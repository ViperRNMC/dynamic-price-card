import { LitElement, html, css } from "lit-element";

import en from "../localize/en.js";
import de from "../localize/de.js";
import es from "../localize/es.js";
import fr from "../localize/fr.js";
import da from "../localize/da.js";
import nl from "../localize/nl.js";
import no from "../localize/no.js";
import sv from "../localize/sv.js";
import {
  findDynamicPriceEntities,
  getCheapestWindow,
  getAutoDetectedPriceEntity,
  getPriceTiers,
  normalizePriceData,
} from "../price-data.js";

const languages = { en, de, es, fr, da, nl, no, sv };
function localize(key, lang) {
  return languages[lang]?.[key] || languages["en"][key] || key;
}

const _localYYYYMMDD = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const _localISODateTime = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `${y}-${m}-${day}T${hh}:${mm}:${ss}`;
};

class PriceTimelineCard extends LitElement {

  constructor() {
    super();
    this._dayOffset = 0; // 0 = today, 1 = tomorrow, 2 = next 24 hours, 3 = multiple days
    this._animating = false;
    this._layoutObserver = null;
  }

  static get colorSchemes() {
    return {
      default: {
        name: 'Default (Red/Green)',
        colors: ['#45C669', '#C66445'],
      },
      energy_gradient: {
        name: 'Energy Gradient',
        colors: [
          '#04822e',
          '#12A141',
          '#79B92C',
          '#C4D81D',
          '#F3DC0C',
          '#EFA51E',
          '#E76821',
          '#DC182F',
        ],
      },
      timeline: {
        name: 'Timeline Colors',
        colors: ['#1dbfac', '#ff832d'],
      },
      uptime_classic: {
        name: 'Uptime Card Classic',
        colors: ['#45C669', '#C6B145', '#C66445'],
      },
      blue_red: {
        name: 'Blue to Red',
        colors: ['#2196F3', '#FF5722'],
      },
      green_yellow_red: {
        name: 'Traffic Light',
        colors: ['#4CAF50', '#FFEB3B', '#F44336'],
      },
    };
  }

  static get properties() {
    return {
      config: {},
      theme: { type: String },
      selectedIndex: { type: Number },
    };
  }


  set hass(hass) {
    if (hass === this._hass) return;
    const oldEntity = this._hass?.states?.[this.config?.price];
    this._hass = hass;
    this._lang = hass?.locale?.language || hass?.language || "en";

    if (oldEntity !== hass?.states?.[this.config?.price]) {
      this.requestUpdate();
    }
  }

  connectedCallback() {
    super.connectedCallback();

    if (typeof ResizeObserver !== "undefined") {
      this._layoutObserver = new ResizeObserver(() => this._updateLayoutDensity());
      this._layoutObserver.observe(this);
    }

    const now = new Date();
    const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    setTimeout(() => {
      this.requestUpdate();

      this._autoUpdateInterval = setInterval(() => {
        this.requestUpdate();
      }, 60_000);
    }, msToNextMinute);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._layoutObserver?.disconnect();
    this._layoutObserver = null;
    if (this._autoUpdateInterval) {
      clearInterval(this._autoUpdateInterval);
      this._autoUpdateInterval = null;
    }
  }

  updated(changedProps) {
    if (changedProps.has("theme")) {
      this._applyTheme();
    }
    this._updateLayoutDensity();
  }

  _updateLayoutDensity() {
    const card = this.shadowRoot?.querySelector("ha-card");
    const height = this.clientHeight;
    if (!card || height <= 0) return;

    const current = this.getAttribute("data-card-density");
    const contentOverflows = card.scrollHeight > card.clientHeight + 4;
    let density = current;

    if (contentOverflows) {
      density = height <= 340 ? "compact" : "short";
    } else if (current) {
      density = height <= 340 ? "compact" : height < 420 ? "short" : null;
    }

    if (density !== current) {
      if (density) {
        this.setAttribute("data-card-density", density);
      } else {
        this.removeAttribute("data-card-density");
      }
    }
  }

  static get styles() {
    return css`
            :host {
              display:block;
              height:100%;
              min-width:0;
              min-height:0;
              --color-bg-light:#fff;
              --color-text-light:#000;
              --color-subtle-light:#666;
              --color-dot-light:#656c72;
              --color-orange-light:#ff832d;
              --color-turquoise-light:#1dbfac;
              --color-bg-dark:#1e1e1e;
              --color-text-dark:#f5f5f5;
              --color-subtle-dark:#aaa;
              --color-dot-dark:#999;
              --color-orange-dark:#ff832d;
              --color-turquoise-dark:#1dbfac;
              --card-bg:var(--ha-card-background, var(--card-background-color, var(--primary-background-color)));
              --card-text:var(--primary-text-color);
              --card-subtle:var(--secondary-text-color);
              --card-dot:var(--divider-color);
              --orange:var(--warning-color, var(--color-orange-light));
              --turquoise:var(--success-color, var(--color-turquoise-light));
              --price-cheap-color:var(--success-color, #35a875);
              --price-normal-color:var(--warning-color, #e2b34d);
              --price-expensive-color:var(--error-color, #df705f);
              box-sizing:border-box;
            }

            ha-card {
              box-sizing:border-box;
              width:100%;
              height:100%;
              min-width:0;
              min-height:0;
              display:flex;
              flex-direction:column;
              overflow:hidden;
              background:var(--card-bg);
              padding:var(--ha-card-padding, 16px);
              color:var(--card-text);
              text-align:left;
            }

            .card-content {
              display:flex;
              flex:1 1 auto;
              flex-direction:column;
              box-sizing:border-box;
              width:100%;
              min-width:0;
              min-height:0;
              container:price-card / inline-size;
            }

            .card-main {
              flex:1 1 auto;
              min-width:0;
              min-height:0;
            }

            .header {
              display:flex;
              justify-content:space-between;
              align-items:flex-start;
            }

            .dynamic-heading {
              display:flex;
              align-items:center;
              flex-wrap:wrap;
              justify-content:space-between;
              gap:12px;
              min-width:0;
              margin-bottom:clamp(12px, 2cqw, 20px);
            }

            .dynamic-title {
              display:flex;
              align-items:center;
              flex:1 1 200px;
              min-width:0;
              gap:8px;
              font-size:clamp(16px, 3.2cqw, 22px);
              font-weight:600;
              text-align:left;
            }

            .dynamic-title ha-icon {
              flex:0 0 auto;
              color:var(--primary-color);
              --mdc-icon-size:1.15em;
            }

            .dynamic-title .title-text {
              min-width:0;
              overflow-wrap:anywhere;
              display:-webkit-box;
              -webkit-box-orient:vertical;
              -webkit-line-clamp:3;
              overflow:hidden;
            }

            .period-control {
              display:flex;
              flex:0 1 auto;
              max-width:100%;
              gap:4px;
              padding:4px;
              border-radius:999px;
              background:var(--card-control-bg, rgba(125, 139, 158, 0.15));
            }

            .period-control button {
              min-width:0;
              border:0;
              border-radius:999px;
              padding:clamp(6px, 1.6cqw, 8px) clamp(8px, 2.4cqw, 16px);
              background:transparent;
              color:var(--card-text);
              font:inherit;
              white-space:nowrap;
              cursor:pointer;
            }

            .period-control button.active {
              background:var(--primary-color);
              color:var(--text-primary-color, white);
            }

            .dynamic-summary {
              display:grid;
              grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);
              gap:clamp(10px, 3cqw, 24px);
              min-width:0;
              margin-bottom:clamp(12px, 2.5cqw, 20px);
              text-align:left;
            }

            .current-price-panel {
              display:flex;
              flex-direction:column;
              justify-content:center;
              min-width:0;
            }

            .summary-label {
              color:var(--card-subtle);
              font-size:14px;
              margin-bottom:4px;
            }

            .hero-price {
              display:flex;
              flex-wrap:wrap;
              align-items:baseline;
              gap:0 6px;
              min-width:0;
              color:var(--success-color, var(--state-icon-active-color, var(--card-text)));
              font-size:clamp(30px, 8cqw, 56px);
              font-weight:750;
              line-height:1.12;
              font-variant-numeric:tabular-nums;
              overflow-wrap:anywhere;
            }

            .hero-price small {
              color:var(--card-text);
              font-size:0.42em;
              font-weight:500;
            }

            .current-period {
              color:var(--card-subtle);
              font-size:14px;
              margin-top:5px;
            }

            .cheapest-panel {
              border-left:1px solid var(--divider-color, rgba(125, 139, 158, 0.35));
              padding-left:clamp(10px, 3cqw, 24px);
              display:flex;
              flex-direction:column;
              justify-content:center;
              min-width:0;
            }

            .cheapest-panel .leaf {
              color:var(--success-color, #219653);
              font-size:22px;
              margin-right:6px;
            }

            .cheapest-range {
              color:var(--success-color, var(--state-icon-active-color, var(--card-text)));
              max-width:100%;
              min-width:0;
              font-size:clamp(20px, 5.5cqw, 38px);
              font-weight:700;
              font-variant-numeric:tabular-nums;
              overflow-wrap:anywhere;
              margin:4px 0;
              line-height:1.15;
            }

            .cheapest-price {
              font-size:clamp(15px, 3cqw, 20px);
              text-align:center;
            }

            .classic-timeline {
              display:grid;
              gap:10px;
              width:100%;
              min-width:0;
            }

            .classic-header {
              display:grid;
              grid-template-columns:minmax(0, 1fr) minmax(0, auto);
              align-items:center;
              gap:clamp(8px, 2cqw, 16px);
              min-width:0;
            }

            .classic-current,
            .classic-range {
              min-width:0;
            }

            .classic-period,
            .classic-range-label {
              color:var(--card-subtle);
              font-size:clamp(11px, 2.8cqw, 13px);
            }

            .classic-price {
              display:flex;
              flex-wrap:wrap;
              align-items:baseline;
              gap:4px;
              font-size:clamp(22px, 6cqw, 32px);
              font-weight:700;
              line-height:1.15;
              font-variant-numeric:tabular-nums;
            }

            .classic-price small {
              font-size:0.55em;
              font-weight:500;
            }

            .classic-range {
              text-align:right;
              color:var(--card-subtle);
              font-size:clamp(11px, 2.8cqw, 13px);
              font-variant-numeric:tabular-nums;
            }

            .classic-rail {
              display:flex;
              align-items:center;
              gap:2px;
              width:100%;
              height:8px;
              min-width:0;
              overflow:hidden;
              position:relative;
            }

            .classic-segment {
              position:relative;
              flex:1 1 0;
              min-width:0;
              height:100%;
              border-radius:999px;
              opacity:0.82;
            }

            .classic-segment.cheap {
              background:var(--price-cheap-color);
            }

            .classic-segment.normal {
              background:var(--price-normal-color);
            }

            .classic-segment.expensive {
              background:var(--price-expensive-color);
            }

            .classic-segment.selected {
              outline:2px solid var(--cheap-highlight-color, var(--price-cheap-color));
              outline-offset:-1px;
              opacity:1;
            }

            .classic-segment.current::after {
              position:absolute;
              top:-5px;
              left:50%;
              width:10px;
              height:10px;
              border:2px solid var(--card-bg);
              border-radius:50%;
              background:var(--primary-color);
              content:"";
              transform:translateX(-50%);
            }

            .classic-scale {
              display:flex;
              justify-content:space-between;
              gap:4px;
              color:var(--card-subtle);
              font-size:clamp(9px, 2.4cqw, 11px);
              font-variant-numeric:tabular-nums;
            }

            .classic-cheapest {
              color:var(--card-subtle);
              font-size:clamp(11px, 2.8cqw, 13px);
            }

            .timeline-labels {
              display:flex;
              justify-content:space-between;
              color:var(--card-subtle);
              font-size:13px;
              margin-bottom:8px;
            }

            .header-left {
              display:flex;
              flex-direction:column;
              align-items:flex-start;
              gap:0
            }

            .time {
              font-size:14px;
              color:var(--card-subtle);
              line-height:1.1;
              margin:0
            }

            .price {
              font-size:24px;
              font-weight:bold;
              color:var(--card-text);
              line-height:1.1;
              margin-top:3px;
              display:flex;
              align-items:baseline;
              justify-content:center;
            }

            .price .value {
              font-size:28px;
              font-weight:800;
            }

            .price .unit {
              font-size:14px;
              font-weight:normal;
              margin-left:6px;
              color:var(--card-text);
            }

            .label {
              font-size:14px;
              color:var(--card-subtle);
              text-align: right;
            }

            .timeline {
              display:flex;
              align-items:flex-end;
              gap:clamp(1px, 0.3cqw, 2px);
              margin:10px 0 12px;
              height:clamp(52px, 11cqw, 96px);
              min-width:0;
              overflow:hidden;
              position:relative;
              z-index: 0;
            }

            .slot {
              flex:1 1 0;
              opacity:1;
              position:relative;
              min-width:0;
              border-radius:5px 5px 2px 2px;
            }

            .slot.cheap {
              background:var(--price-cheap-color);
            }

            .slot.normal {
              background:var(--price-normal-color);
            }

            .slot.expensive {
              background:var(--price-expensive-color);
            }

            .slot.selected {
              outline:2px solid var(--cheap-highlight-color, var(--price-cheap-color));
              outline-offset:2px;
              opacity:1;
            }

            .dynamic-legend {
              display:flex;
              flex-wrap:wrap;
              justify-content:center;
              gap:8px 18px;
              margin-top:12px;
              color:var(--card-subtle);
              font-size:12px;
            }

            .dynamic-legend span {
              display:flex;
              align-items:center;
              gap:6px;
            }

            .legend-dot {
              width:8px;
              height:8px;
              border-radius:50%;
              display:inline-block;
            }

            .legend-dot.cheap {
              background:var(--price-cheap-color);
            }

            .legend-dot.normal {
              background:var(--price-normal-color);
            }

            .legend-dot.expensive {
              background:var(--price-expensive-color);
            }

            .slot:first-child {
              border-top-left-radius:5px;
              border-bottom-left-radius:5px;
            }

            .slot:last-child {
              border-top-right-radius:5px;
              border-bottom-right-radius:5px;
            }

            .slot.marker::after {
              content:"";
              position:absolute;
              top:50%;
              left:calc(var(--progress,0)*100%);
              transform:translate(-50%,-50%);
              width:3px;
              height:14px;
              background:inherit;
              border:2px solid var(--card-bg);
              border-radius:10px;
              box-shadow:0 0 4px rgba(0,0,0,0.3);
              z-index:1;
            }

            .faded {
              opacity:0.3;
            }

            .scale {
              display:flex;
              justify-content:space-between;
              gap:4px;
              width:100%;
              min-width:0;
              font-size:clamp(10px, 2.5cqw, 12px);
              color:var(--card-subtle);
              margin:6px 0 0;
            }

            .overview-main {
              display:flex;
              flex-direction:column;
              justify-content:space-between;
            }

            .overview-main .dynamic-summary {
              flex:0 0 auto;
              min-height:220px;
              align-items:center;
              margin-bottom:0;
            }

            .overview-main .timeline {
              height:clamp(72px, 18cqw, 132px);
            }

            @container price-card (max-width: 360px) {
              .overview-main .dynamic-summary {
                flex:0 0 auto;
                min-height:0;
              }

              .dynamic-summary {
                grid-template-columns:minmax(0, 1fr);
                gap:10px;
              }

              .cheapest-panel {
                border-left:0;
                border-top:1px solid var(--divider-color, rgba(125, 139, 158, 0.35));
                padding:10px 0 0;
              }

              .dynamic-title {
                flex-basis:100%;
                font-size:clamp(14px, 4cqw, 16px);
              }

              .period-control button {
                flex:1 1 auto;
                padding:6px 10px;
                font-size:clamp(12px, 3cqw, 14px);
              }

              .period-control {
                flex:1 1 100%;
              }

              .cheapest-range {
                text-align:left;
              }
            }

            @container price-card (max-width: 340px) {
              .dynamic-legend {
                display:none;
              }

              .classic-range {
                display:none;
              }

              .cheapest-price {
                text-align:left;
              }

              .timeline-labels {
                font-size:11px;
              }
            }

            @container price-card (max-width: 480px) {
              .dynamic-title {
                flex-basis:100%;
              }

              .dynamic-title .title-text {
                -webkit-line-clamp:1;
              }

              .period-control {
                flex:1 1 100%;
              }

              .period-control button {
                flex:1 1 auto;
              }

            }

            :host([data-card-density="short"]) ha-card {
              padding:10px;
            }

            :host([data-card-density="short"]) .dynamic-heading,
            :host([data-card-density="short"]) .dynamic-summary {
              margin-bottom:6px;
            }

            :host([data-card-density="short"]) .overview-main .dynamic-summary {
              flex:0 0 auto;
              min-height:0;
            }

            :host([data-card-density="short"]) .hero-price {
              font-size:clamp(22px, 5cqw, 36px);
            }

            :host([data-card-density="short"]) .timeline {
              height:clamp(36px, 8cqw, 64px);
              margin:6px 0;
            }

            :host([data-card-density="short"]) .bars-wrapper {
              height:clamp(32px, 8cqw, 56px);
              margin:8px 0;
            }

            :host([data-card-density="short"]) .block {
              height:16px;
            }

            :host([data-card-density="short"]) .bar-labels,
            :host([data-card-density="short"]) .blocks-time-labels,
            :host([data-card-density="short"]) .dynamic-legend {
              display:none;
            }

            :host([data-card-density="short"]) .circle-container {
              width:min(100%, 112px);
            }

            :host([data-card-density="short"]) .card-main > svg {
              max-height:180px;
            }

            :host([data-card-density="short"]) .graph-summary h3,
            :host([data-card-density="short"]) .graph-summary h5 {
              font-size:clamp(11px, 3cqw, 14px);
            }

            :host([data-card-density="compact"]) ha-card {
              padding:6px;
            }

            :host([data-card-density="compact"]) .card-main {
              overflow:hidden;
            }

            :host([data-card-density="compact"]) .dynamic-heading {
              gap:4px;
              margin-bottom:4px;
            }

            :host([data-card-density="compact"]) .dynamic-title .title-text {
              -webkit-line-clamp:1;
            }

            :host([data-card-density="compact"]) .summary-label,
            :host([data-card-density="compact"]) .current-period,
            :host([data-card-density="compact"]) .cheapest-price,
            :host([data-card-density="compact"]) .timeline-labels,
            :host([data-card-density="compact"]) .scale,
            :host([data-card-density="compact"]) .dynamic-legend,
            :host([data-card-density="compact"]) .bar-labels,
            :host([data-card-density="compact"]) .blocks-time-labels,
            :host([data-card-density="compact"]) .slider-container {
              display:none;
            }

            :host([data-card-density="compact"]) .dynamic-summary {
              grid-template-columns:repeat(2, minmax(0, 1fr));
              gap:6px;
              margin-bottom:2px;
            }

            :host([data-card-density="compact"]) .cheapest-panel {
              border:0;
              padding:0;
            }

            :host([data-card-density="compact"]) .cheapest-panel .leaf {
              font-size:16px;
            }

            :host([data-card-density="compact"]) .hero-price {
              font-size:clamp(18px, 5cqw, 28px);
            }

            :host([data-card-density="compact"]) .hero-price small {
              font-size:0.38em;
            }

            :host([data-card-density="compact"]) .cheapest-range {
              font-size:clamp(14px, 4cqw, 22px);
              margin:2px 0;
            }

            :host([data-card-density="compact"]) .timeline {
              height:clamp(24px, 7cqw, 38px);
              margin:4px 0;
            }

            :host([data-card-density="compact"]) .bars-wrapper {
              height:clamp(24px, 7cqw, 38px);
              margin:4px 0;
            }

            :host([data-card-density="compact"]) .bar-header {
              margin-bottom:4px;
            }

            :host([data-card-density="compact"]) .bar-title {
              display:none;
            }

            :host([data-card-density="compact"]) .blocks-container {
              gap:0;
              padding:2px 0;
            }

            :host([data-card-density="compact"]) .block {
              height:12px;
            }

            :host([data-card-density="compact"]) .circle-container {
              width:min(100%, 80px);
            }

            :host([data-card-density="compact"]) .circle-text .value {
              font-size:18px;
            }

            :host([data-card-density="compact"]) .circle-text .unit,
            :host([data-card-density="compact"]) .circle-text .time {
              font-size:10px;
            }

            :host([data-card-density="compact"]) .card-main > svg {
              max-height:100px;
            }

            :host([data-card-density="compact"]) .graph-summary h3 {
              display:none;
            }

            :host([data-card-density="compact"]) .graph-summary h5 {
              font-size:11px;
            }

            :host([data-card-density="compact"]) .period-control button {
              font-size:11px;
            }

            .scale .tick {
              display:flex;
              flex-direction:column;
              align-items:center;
            }

            .scale .dot {
              width:4px;
              height:4px;
              border-radius:50%;
              background:var(--card-dot);
              margin-bottom:5px;
            }

            .scale .tick:first-child .dot,
            .scale .tick:last-child .dot {
              border-radius:50%;
            }

            .scale .dot.faded {
              opacity:0.4;
            }

            .scale .hour {
              font-variant-numeric:tabular-nums;
              text-align:center;
            }
        
             .circle-container {
              position:relative;
               width:min(100%, 150px);
               aspect-ratio:1;
              margin:0 auto;
            }

            .circle-container svg {
               display:block;
               width:100%;
               height:100%;
              transform:rotate(-90deg);
            }

            .circle-text {
              position:absolute;
              top:50%;
              left:50%;
              transform:translate(-50%,-50%);
              text-align:center;
            }

            .circle-text .value {
              font-size:28px;
              font-weight:bold;
              color:var(--card-text);
            }

            .circle-text .unit {
              font-size:16px;
              margin-left:4px;
              color:var(--card-text);
            }

            .circle-text .time {
              font-size:14px;
              color:var(--card-subtle);
              margin-top:4px;
            }

            .slider-container {
              display:flex;
              align-items:stretch;
              width:100%;
              min-width:0;
              margin-top:4px;
            }

            input[type="range"] {
              flex:1 1 100%;
              width:100%;
              min-width:0;
              height:6px;
              border-radius:5px;
              background:var(--primary-color);
              outline:none;
              opacity:0.9;
              transition:background 0.3s;
            }

            input[type="range"]::-webkit-slider-thumb {
              width:18px;
              height:18px;
              border-radius:50%;
              background:var(--slider-color,var(--accent-color));
              cursor:pointer;
            }

            input[type="range"]::-moz-range-thumb {
              width:18px;
              height:18px;
              border-radius:50%;
              background:var(--slider-color,var(--accent-color));
              cursor:pointer;
            }

            /* --- No Data Ticker  --- */
            .ticker-container {
              width: min(100%, 240px);
              height: 60px;
              overflow: hidden;
              text-align: center;
              margin: 0 auto;
            }
            
            .ticker-svg {
              width: 480px;
              height: 60px;
              animation: scroll 4s linear infinite;
            }
            
            .ticker-svg polyline {
              fill: none;
              stroke: var(--no-data-line, var(--primary-color)); 
              stroke-width: 2;
              stroke-linejoin: round;
            }
            
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-240px); }
            }
            
            .no-data-text {
              font-size: 14px;
              color: var(--no-data-text, var(--secondary-text-color));
              text-align: center;
            }
            
            .day-toggle {
              display:flex;
              width:100%;
              margin-top:12px;
            }

            .day-toggle .period-control {
              width:100%;
            }

            .day-toggle .period-control button {
              flex:1 1 0;
            }
            
            .cheap-times-summary {
              display:flex;
              align-items:center;
              gap:6px;
              box-sizing:border-box;
              width:100%;
              min-width:0;
              height:24px;
              margin-top:2px;
              overflow:hidden;
              color:var(--card-subtle);
              font-size:12px;
              white-space:nowrap;
            }

            .cheap-times-icon,
            .cheap-times-label,
            .current-price-summary {
              flex:0 0 auto;
            }

            .current-price-summary {
              overflow:hidden;
              color:var(--card-text);
              font-variant-numeric:tabular-nums;
              text-overflow:ellipsis;
            }

            .cheap-times-summary.no-current {
              justify-content:flex-start;
            }

            .cheap-times-summary.no-current .cheap-times-icon {
              margin-left:0;
            }

            .cheap-times-summary.no-current .cheap-times-ranges {
              flex:1 1 auto;
              justify-content:flex-start;
            }

            .cheap-times-summary.no-current .cheap-time-chip {
              flex:1 1 auto;
              text-align:center;
            }

            .cheap-times-icon {
              margin-left:auto;
              color:var(--success-color, var(--primary-color));
            }

            .cheap-times-ranges {
              display:flex;
              flex:0 1 auto;
              gap:5px;
              min-width:0;
              overflow:hidden;
            }

            .cheap-time-chip {
              flex:0 0 auto;
              max-width:100%;
              overflow:hidden;
              padding:2px 6px;
              border-radius:999px;
              background:rgba(125, 139, 158, 0.14);
              color:var(--primary-text-color, var(--card-text));
              text-overflow:ellipsis;
            }
            
            /* --- Bar View --- */
            .bar-container {
              width:100%;
              min-width:0;
              padding: 8px 0;
            }
            
            .bar-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 12px;
            }
            
            .bar-title {
              font-size: 18px;
              font-weight: 600;
            }
            
            .bar-current-price {
              display: flex;
              flex-direction: column;
              align-items: flex-end;
              line-height: 1.15;
            }

            .bar-price {
              font-size: 16px;
              font-weight: 600;
            }

            .bar-time {
              font-size: 12px;
              font-weight: 500;
              color: var(--card-subtle, #9aa4b2);
              font-variant-numeric: tabular-nums;
            }
            
            .bars-wrapper {
              position: relative;
              display: flex;
              gap: 1px;
              width:100%;
              min-width:0;
              height: clamp(56px, 16cqw, 80px);
              align-items: flex-end;
              margin: 16px 0;
              overflow:hidden;
            }
            
            .bar {
              flex: 1;
              position: relative;
              border-radius: 3px 3px 0 0;
              transition: opacity 0.2s;
              min-width: 0;
            }
            
            .bar.current {
              position: relative;
            }
            
            .bar.current::before {
              content: '';
              position: absolute;
              top: -12px;
              left: 50%;
              transform: translateX(-50%);
              width: 0;
              height: 0;
              border-left: 6px solid transparent;
              border-right: 6px solid transparent;
              border-top: 8px solid var(--primary-color);
            }
            
            .bar-labels {
              display: flex;
              gap: 1px;
              min-width:0;
              overflow:hidden;
              font-size: clamp(8px, 2cqw, 10px);
              color: var(--card-subtle);
              margin-top: 4px;
            }
            
            .bar-label {
              flex: 1;
              text-align: center;
              min-width: 0;
            }
            
            .bar-label.highlight {
              font-weight: 600;
              color: var(--card-text);
            }
            
            .cheap-highlight {
              position: absolute;
              bottom: 0;
              height: 100%;
              background: var(--cheap-highlight-color, var(--success-color, var(--state-icon-active-color, var(--green-color, var(--turquoise)))));
              opacity: 0.15;
              border-radius: 4px;
              pointer-events: none;
            }
            
            .bar-footer {
              display: flex;
              justify-content: space-between;
              font-size: 12px;
              color: var(--card-subtle);
              margin-top: 8px;
            }
            
            /* Blocks View */
            .blocks-container {
              display: flex;
              flex-direction: column;
              gap: 2px;
              width:100%;
              min-width:0;
              overflow:hidden;
              padding: 8px 0;
              background: transparent;
            }
            
            .blocks-row {
              display: flex;
              gap: 1px;
              min-width:0;
              position:relative;
            }
            
            .block {
              flex: 1;
              height: 20px;
              min-width:0;
              border-radius: 4px;
              position: relative;
              cursor: pointer;
              transition: transform 0.2s, box-shadow 0.2s;
            }
            
            .block:hover {
              transform: scale(1.05);
              box-shadow: 0 2px 8px rgba(0,0,0,0.2);
              z-index: 10;
            }
            
            .block.current {
              outline:2px solid var(--info-color, #2196f3);
              outline-offset:-2px;
              z-index:1;
            }

            .block.current::before {
              content: '';
              position: absolute;
              top: -14px;
              left: 50%;
              transform: translateX(-50%);
              width: 0;
              height: 0;
              border-left: 10px solid transparent;
              border-right: 10px solid transparent;
              border-top: 13px solid var(--info-color, #2196f3);
              filter: drop-shadow(0 1px 2px var(--card-bg));
              z-index:2;
            }

            .block.current::after {
              content:"";
              position:absolute;
              top:-24px;
              left:50%;
              width:3px;
              height:11px;
              background:var(--info-color, #2196f3);
              transform:translateX(-50%);
              border-radius:3px 3px 0 0;
            }

            /* Now mode: "now" marker and tomorrow-boundary divider */
            .now-marker {
              position:absolute;
              top:-18px;
              bottom:0;
              width:2px;
              background:var(--info-color, #2196f3);
              border-radius:2px;
              z-index:7;
              pointer-events:none;
            }
            .now-marker > span {
              position:absolute;
              left:50%;
              top:0;
              transform:translate(-50%, -100%);
              padding:1px 6px;
              background:var(--info-color, #2196f3);
              color:var(--info-text, #fff);
              border-radius:4px;
              font-size:9px;
              font-weight:700;
              line-height:15px;
              white-space:nowrap;
              box-shadow:0 1px 3px rgba(0,0,0,0.25);
            }
            .day-divider {
              position:absolute;
              top:-12px;
              bottom:-6px;
              width:2px;
              background:var(--card-text, rgba(0,0,0,0.3));
              opacity:0.4;
              z-index:5;
              pointer-events:none;
            }
            .day-divider > span {
              position:absolute;
              left:50%;
              top:0;
              transform:translate(-50%, -100%);
              padding:0 4px;
              background:var(--card-bg, #fafafa);
              color:var(--card-subtle, rgba(0,0,0,0.55));
              border-radius:3px;
              font-size:9px;
              font-weight:600;
              white-space:nowrap;
            }
            .card-content.now-mode .timeline,
            .card-content.now-mode .bars-wrapper,
            .card-content.now-mode .classic-rail,
            .card-content.now-mode .blocks-row {
              overflow:visible;
            }
            .card-content.now-mode .timeline {
              margin-top:22px;
            }
            .card-content.now-mode .bars-wrapper {
              margin-top:22px;
            }
            .card-content.now-mode .classic-rail {
              margin-top:22px;
            }
            .card-content.now-mode .blocks-container {
              padding-top:22px;
            }
            
            .blocks-time-labels {
              display: flex;
              gap: 1px;
              min-width:0;
              overflow:hidden;
              font-size: clamp(8px, 2cqw, 10px);
              color: var(--card-subtle);
              margin-top: 4px;
            }
            
            .blocks-time-labels .time-label {
              flex: 1;
              text-align: center;
            }
            
            /* --- Tooltip --- */
            .price-tooltip {
              position: fixed;
              background: rgba(0, 0, 0, 0.9);
              color: white;
              padding: 8px 12px;
              border-radius: 6px;
              font-size: 12px;
              pointer-events: none;
              z-index: 10000;
              max-width: min(320px, calc(100vw - 24px));
              white-space: normal;
              overflow-wrap: anywhere;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
              display: none;
            }
            
            .price-tooltip.visible {
              display: block;
            }
            
            .price-tooltip::after {
              content: '';
              position: absolute;
              top: 100%;
              left: 50%;
              transform: translateX(-50%);
              border: 6px solid transparent;
              border-top-color: rgba(0, 0, 0, 0.9);
            }
                        
        `;
  }

  setConfig(config) {
    const price = config.price || config.entity || "";
    const startView = config.navigation_settings?.start_view ?? config.start_view ?? "today";
    
    const shouldResetOffset = !this.config ||
      this.config.price !== price ||
      this.config.navigation_settings?.start_view !== startView;
    
    this.config = {
      ...config,
      price,
      icon: config.icon ?? "mdi:currency-eur",
      view: config.view === "timeline" ? "overview" : config.view ?? "overview",
      window_hours: config.window_hours ?? 2,
      navigation_settings: {
        day_switch: config.navigation_settings?.day_switch ?? config.day_switch ?? true,
        start_view: startView,
        ...config.navigation_settings,
      },
      display_settings: {
        graph_hours: 48,
        graph_start_from: false,
        ...config.display_settings,
      },
    };
    this.theme = this.config.appearance_settings?.theme || "theme";
    this.colorScheme = this.config.appearance_settings?.color_scheme || "default";
    this.selectedIndex = undefined;
    
    if (shouldResetOffset) {
      switch (this.config.navigation_settings?.start_view) {
        case "tomorrow":
          this._dayOffset = 1;
          break;
        case "now":
        case "from_now":
          this._dayOffset = 2;
          break;
        default:
          this._dayOffset = 0;
      }
    }
  }

  _onSliderChange(ev) {
    this.selectedIndex = parseInt(ev.target.value, 10);
  }


  _applyTheme() {
    switch (this.theme) {
      case "dark":
        this.style.setProperty("--card-bg", "var(--color-bg-dark)");
        this.style.setProperty("--card-text", "var(--color-text-dark)");
        this.style.setProperty("--card-subtle", "var(--color-subtle-dark)");
        this.style.setProperty("--card-dot", "var(--color-dot-dark)");
        this.style.setProperty("--orange", "var(--color-orange-dark)");
        this.style.setProperty("--turquoise", "var(--color-turquoise-dark)");
        this.style.setProperty("--no-data-line", "var(--orange)");
        this.style.setProperty("--no-data-text", "var(--color-subtle-dark)");
        break;
      case "theme":
        this.style.setProperty("--card-bg", "var(--ha-card-background, var(--card-background-color))");
        this.style.setProperty("--card-text", "var(--primary-text-color)");
        this.style.setProperty("--card-subtle", "var(--secondary-text-color)");
        this.style.setProperty("--card-dot", "var(--divider-color)");
        this.style.setProperty("--orange", "var(--accent-color)");
        this.style.setProperty("--turquoise", "var(--state-icon-color)");
        this.style.setProperty("--no-data-line", "var(--accent-color)");
        this.style.setProperty("--no-data-text", "var(--secondary-text-color)");
        break;
      default:
        this.style.setProperty("--card-bg", "var(--color-bg-light)");
        this.style.setProperty("--card-text", "var(--color-text-light)");
        this.style.setProperty("--card-subtle", "var(--color-subtle-light)");
        this.style.setProperty("--card-dot", "var(--color-dot-light)");
        this.style.setProperty("--orange", "var(--color-orange-light)");
        this.style.setProperty("--turquoise", "var(--color-turquoise-light)");
        this.style.setProperty("--no-data-line", "var(--orange)");
        this.style.setProperty("--no-data-text", "var(--color-subtle-light)");
    }
  }

  _getDataTimeLabel(data, index) {
    const startTime = new Date(data[index]?.start_time);
    const endTime =
      index + 1 < data.length
        ? new Date(data[index + 1].start_time)
        : data[index]?.end_time
          ? new Date(data[index].end_time)
          : new Date(startTime.getTime() + 15 * 60000);

    const format = (date) =>
      date.toTimeString().slice(0, 5); // "HH:MM"

    return `${format(startTime)}-${format(endTime)}`;
  }

  _getCurrentDataIndex(data, now) {
    let bestIndex = 0;
    let bestDiff = Number.POSITIVE_INFINITY;
    for (let i = 0; i < data.length; i++) {
      const start = new Date(data[i].start_time);
      const diff = now - start;
      if (diff >= 0 && diff < bestDiff) {
        bestDiff = diff;
        bestIndex = i;
      }
    }
    return bestIndex;
  }

  _getDataForOffset(entity, offset = 0) {
    const attributes = entity?.attributes || {};
    const allData = normalizePriceData(attributes);
    
    if (offset === 2) {
      // "Now" view: window runs from the start of the current hour (-1h for
      // context) up to the selected number of hours ahead, so the now marker
      // sits near the beginning of the display.
      const now = Date.now();
      const configuredHours = Number(this.config?.navigation_settings?.now_hours);
      const hours = [24, 48].includes(configuredHours) ? configuredHours : 24;
      const nowDate = new Date(now);
      nowDate.setMinutes(0, 0, 0);
      const windowStart = nowDate.getTime() - 60 * 60 * 1000;
      const until = nowDate.getTime() + hours * 60 * 60 * 1000;

      return allData.flatMap((item, index) => {
        const start = new Date(item.start_time).getTime();
        const declaredEnd = new Date(item.end_time ?? "").getTime();
        const nextStart = new Date(allData[index + 1]?.start_time).getTime();
        const end = Number.isFinite(declaredEnd) && declaredEnd > start
          ? declaredEnd
          : Number.isFinite(nextStart) && nextStart > start
            ? nextStart
            : start + 60 * 60 * 1000;

        if (end <= windowStart || start >= until) return [];

        return [{
          ...item,
          start_time: new Date(Math.max(start, windowStart)).toISOString(),
          end_time: new Date(Math.min(end, until)).toISOString(),
        }];
      });
    } else if (offset === 3) {
      const now = new Date();
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      const tomorrow = new Date(now);
      tomorrow.setDate(now.getDate() + 1);
      const filtered = allData.filter(item => {
        const date = new Date(item.start_time);
        return (
          this._isSameDay(date, yesterday) ||
          this._isSameDay(date, now) ||
          this._isSameDay(date, tomorrow)
        );
      });
      return filtered;
    } else if (offset === 1 || offset === 0) {
      const date = new Date();
      date.setDate(date.getDate() + offset);
      return allData.filter(item => {
        const start = new Date(item.start_time);
        return start.getFullYear() === date.getFullYear() &&
          start.getMonth() === date.getMonth() &&
          start.getDate() === date.getDate();
      });
    }
  }

  _isSameDay(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();
  }

  _hasPriceData(data) {
    return data.every(obj => obj.hasOwnProperty('price_per_kwh'));
  }

  _calculateAveragePrice(data) {
    if (!data || data.length === 0) return 0;

    const centsRounded = data.map(item => {
      const centValue = item.price_per_kwh * 100;
      return Math.round(centValue * 10) / 10;
    });

    const sum = centsRounded.reduce((acc, val) => acc + val, 0);
    const average = sum / centsRounded.length;

    const rounded = Math.round(average);

    return rounded / 100;
  }

  _getCheapestWindow(data, durationHours = 2, notBefore = 0) {
    return getCheapestWindow(data, durationHours, notBefore);
  }

  _roundCent(price_per_kwh) {
    return (Math.round(Math.round(price_per_kwh * 100 * 10) / 10) / 100);
  }

  _getColorForPrice(price, min, max) {
    const schemes = PriceTimelineCard.colorSchemes;
    const schemeName = this.colorScheme || 'default';
    const scheme = schemes[schemeName] || schemes.default;
    const colors = scheme.colors;
    
    // Normalize price between 0 and 1
    const ratio = (price - min) / (max - min || 1);
    
    // For 2-color schemes: 0 = first color (cheap), 1 = last color (expensive)
    if (colors.length === 2) {
      return ratio <= 0.5 ? colors[0] : colors[1];
    }
    
    // For multi-color schemes: interpolate through gradient
    const index = Math.min(Math.floor(ratio * colors.length), colors.length - 1);
    return colors[index];
  }

  _getPriceRange(data) {
    if (!data || data.length === 0) {
      return { min: undefined, max: undefined };
    }

    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;

    for (const item of data) {
      const price = parseFloat(item.price_per_kwh);
      if (isNaN(price)) continue;
      if (price < min) min = price;
      if (price > max) max = price;
    }

    return { min, max };
  }

  _getCurrency(lang = this.hass?.language || "en") {
    //default =cent
    const defaultCurrency = localize("unit_cent", lang);

    const cur = this.config.currency;
    if (typeof cur === "string" && cur.trim()) {
      return cur.trim();
    }
    if (cur && typeof cur === "object") {
      return cur.name || cur.symbol || defaultCurrency;
    }
    return defaultCurrency;
  }

  _getCheapIntervalsPerDay(data) {
    const byDay = {};

    for (const item of data) {
      const d = new Date(item.start_time);
      const date = _localYYYYMMDD(d);

      if (!byDay[date]) byDay[date] = [];
      const price = Math.round(item.price_per_kwh * 1000) / 1000;
      byDay[date].push(price);
    }

    const result = {};

    for (const [day, prices] of Object.entries(byDay)) {
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      const rel = prices.map((p) => (p - min) / (max - min || 1));

      const sorted = [...rel].sort((a, b) => a - b);
      const threshold = sorted[Math.floor(0.25 * (sorted.length - 1))];

      result[day] = rel.map((r) => r <= threshold);
    }

    return result;
  };


  _getCheapPhasesPerDay(data) {
    const dayFlags = this._getCheapIntervalsPerDay(data);

    const timesByDay = {};
    for (const item of data) {
      const d = new Date(item.start_time);
      const date = _localYYYYMMDD(d);
      if (!timesByDay[date]) timesByDay[date] = [];
      timesByDay[date].push(new Date(item.start_time));
    }

    const result = {};

    for (const [day, flags] of Object.entries(dayFlags)) {
      const times = timesByDay[day];
      const phases = [];
      let start = null;


      let intervalMs = 60 * 60 * 1000;
      if (times.length > 1) {
        intervalMs = times[1] - times[0];
      }

      for (let i = 0; i < flags.length; i++) {
        if (flags[i] && start === null) {
          start = new Date(times[i]);
        }
        if ((!flags[i] || i === flags.length - 1) && start !== null) {
          const endIndex = flags[i] ? i : i - 1;
          const end = new Date(times[endIndex].getTime() + intervalMs);

          phases.push({
            start: _localISODateTime(start),
            end: _localISODateTime(end),
          });

          start = null;
        }
      }

      result[day] = phases;
    }

    return this._getFutureCheapPhases(result);
  };

  _getFutureCheapPhases(phasesObj) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayStr = _localYYYYMMDD(today);
    const ONE_HOUR = 60 * 60 * 1000;
    const result = {};

    for (const [day, phases] of Object.entries(phasesObj)) {
      const filtered = [];
      const isToday = day === todayStr;

      for (const phase of phases) {
        const start = new Date(phase.start);
        const end = new Date(phase.end);
        const duration = end - start;

        // Show all phases from today (even past ones), but only future phases for other days
        const shouldShow = isToday ? duration >= ONE_HOUR : (end > now && duration >= ONE_HOUR);

        if (shouldShow) {
          filtered.push({
            start: _localISODateTime(start),
            end: _localISODateTime(end),
            name: phase.name?phase.name: "-",
          });
        }
      }

      if (filtered.length > 0) {
        result[day] = filtered;
      }
    }

    return result;
  }
  
  
     _buildGroupedTimeSlots(offset) {
      const result = {};
      this.config.cheap_time_sources.forEach((entityId) => {
        const entity = this._hass.states[entityId];
        
        // Support both formats: Tibber (data array) and Frank Energie (prices array)
        const dataArray = entity?.attributes?.data || entity?.attributes?.prices || [];
        if (!entity || !entity.attributes || !Array.isArray(dataArray)) return;
    
        const name = entity.attributes.friendly_name || entityId;
    
        dataArray.forEach((item) => {
          // Support both formats
          const start = item.start_time || item.from;
          const end = item.end_time || item.till;
    
          const dateKey = start.substring(0, 10); // "YYYY-MM-DD"
    
          if (!result[dateKey]) {
            result[dateKey] = [];
          }
    
          result[dateKey].push({
            start,
            end,
            name,
          });
        });
      });

      Object.keys(result).forEach((date) => {
        result[date].sort((a, b) => new Date(a.start) - new Date(b.start));
      });
      
      let futurePhases = this._getFutureCheapPhases(result);
      if (offset === 2) {
        const now = Date.now();
        const until = now + 24 * 60 * 60 * 1000;

        return Object.entries(futurePhases).reduce((filtered, [day, phases]) => {
          const visible = phases.flatMap((phase) => {
            const start = new Date(phase.start).getTime();
            const end = new Date(phase.end).getTime();
            const clippedStart = Math.max(start, now);
            const clippedEnd = Math.min(end, until);
            if (clippedEnd <= clippedStart) return [];

            return [{
              ...phase,
              start: _localISODateTime(new Date(clippedStart)),
              end: _localISODateTime(new Date(clippedEnd)),
            }];
          });

          if (visible.length) filtered[day] = visible;
          return filtered;
        }, {});
      }

      if(offset === 0 || offset === 1){
      const date = new Date();
        date.setDate(date.getDate() + offset);
        const key = date.toISOString().split('T')[0];
        const filteredPhases = Object.keys(futurePhases)
          .filter(k => k === key)
          .reduce((obj, k) => {
            obj[k] = futurePhases[k];
            return obj;
          }, {});
        return filteredPhases;
      }
      return futurePhases;
    }
    
  _generateChart(data,dataIntervalls, currentIndex, average, lang) {
    const rawData = data;
    const parsed = rawData.map(d => ({
      time: new Date(d.start_time),
      cent: d.price_per_kwh * 100
    }));
    parsed.sort((a, b) => a.time - b.time);

    const start = parsed[0].time;
    const end = parsed[parsed.length - 1].time;
    const now = new Date();
    const hasTomorrow = rawData.some(d => new Date(d.start_time).getDate() !== start.getDate());
    const width = 500;
    const height = 300;
    const margin = { left: 42, right: 20, top: 30, bottom: 35 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const min = Math.min(...parsed.map(p => p.cent)) * 0.9;
    const max = Math.max(...parsed.map(p => p.cent)) * 1.05;

    const xFor = t => margin.left + ((t - start) / (end - start)) * innerW;
    const yFor = v => margin.top + innerH - ((v - min) / (max - min)) * innerH;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    // --- Y- ---
    const style = getComputedStyle(this);

    function toRgbString(color) {
      if (!color) return "255,255,255"; // fallback

      color = color.trim();

      // rgb(...) ,  rgba(...) 
      if (/^rgba?\(/i.test(color)) {
        const match = color.match(/\d+,\s*\d+,\s*\d+/);
        return match ? match[0] : "255,255,255";
      }

      // Hex
      if (/^#([a-f\d]{3}|[a-f\d]{6})$/i.test(color)) {
        let hex = color.replace(
          /^#([a-f\d])([a-f\d])([a-f\d])$/i,
          "#$1$1$2$2$3$3"
        );
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
          ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
          : "255,255,255";
      }

      //color names ( "lightgray", ... ) parsing by browser
      const temp = document.createElement("div");
      temp.style.color = color;
      document.body.appendChild(temp);

      const cs = getComputedStyle(temp).color;
      document.body.removeChild(temp);

      const match = cs.match(/\d+,\s*\d+,\s*\d+/);
      return match ? match[0] : "255,255,255";
    }

    const color = toRgbString(style.getPropertyValue("--card-subtle").trim() || "255,255,255");
    const step = Math.round((max - min) / 5);
    for (let v = Math.round(min); v <= Math.round(max); v += step) {
      const y = yFor(v);
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", margin.left);
      line.setAttribute("x2", width - margin.right);
      line.setAttribute("y1", y);
      line.setAttribute("y2", y);
      line.setAttribute("stroke", `rgba(${color}, 0.2)`);
      svg.appendChild(line);

      const txt = document.createElementNS(svgNS, "text");
      txt.setAttribute("x", 8);
      txt.setAttribute("fill", "var(--card-text)");
      txt.setAttribute("y", y + 4);
      txt.setAttribute("class", "axis-label");
      txt.textContent = Math.round(v);
      svg.appendChild(txt);
    }

    // --- X- ---
    const totalHours = Math.ceil((end - start) / 3600000);
    for (let h = 0; h <= totalHours; h += (hasTomorrow ? 4 : 2)) {
      const t = new Date(start.getTime() + h * 3600000);
      const x = xFor(t);
      const txt = document.createElementNS(svgNS, "text");
      txt.setAttribute("x", x);
      txt.setAttribute("y", height - 6);
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("class", "time-label");
      txt.setAttribute("fill", "var(--card-text)");
      txt.textContent = String(t.getHours()).padStart(2, "0");
      svg.appendChild(txt);
    }

    // --- Plot  ---
    const pts = parsed.map(p => ({ x: xFor(p.time), y: yFor(p.cent), v: p.cent, time: p.time }));
    let d = `M${pts[0].x},${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const curr = pts[i];
      d += ` H${curr.x} V${curr.y}`;
    }

    // Past faded
    const grad = document.createElementNS(svgNS, "linearGradient");
    grad.setAttribute("id", "lineGradient");
    grad.setAttribute("gradientUnits", "userSpaceOnUse");
    grad.setAttribute("x1", margin.left);
    grad.setAttribute("x2", width - margin.right);

    grad.innerHTML = pts.map(p => {
      const offset = ((p.x - margin.left) / innerW) * 100;
      const priceInKwh = p.v / 100;
      const minPrice = Math.min(...parsed.map(pt => pt.cent)) / 100;
      const maxPrice = Math.max(...parsed.map(pt => pt.cent)) / 100;
      const color = this._getColorForPrice(priceInKwh, minPrice, maxPrice);
      const past = p.time < now ? 0.25 : 1;
      return `<stop offset="${offset}%" stop-color="${color}" stop-opacity="${past}" />`;
    }).join("");
    svg.prepend(grad);

    // Create filled area under the line (if gradient_fill is enabled)
    if (this.config.appearance_settings?.gradient_fill) {
      const areaPath = d + ` L ${width - margin.right},${margin.top + innerH} L ${margin.left},${margin.top + innerH} Z`;
      const area = document.createElementNS(svgNS, "path");
      area.setAttribute("d", areaPath);
      area.setAttribute("fill", "url(#lineGradient)");
      area.setAttribute("fill-opacity", "0.15");
      area.setAttribute("stroke", "none");
      svg.appendChild(area);
    }

    // Line on top of the fill
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "url(#lineGradient)");
    path.setAttribute("stroke-width", "2.6");
    svg.appendChild(path);

    // average line
    const yAvg = yFor(average);
    const avgLine = document.createElementNS(svgNS, "line");
    avgLine.setAttribute("x1", margin.left);
    avgLine.setAttribute("x2", width - margin.right);
    avgLine.setAttribute("y1", yAvg);
    avgLine.setAttribute("y2", yAvg);
    avgLine.setAttribute("stroke", `rgba(${color}, 0.35)`);
    avgLine.setAttribute("stroke-dasharray", "4 3");
    avgLine.setAttribute("stroke-width", 2);
    svg.appendChild(avgLine);


    // Midnight
    let midnight = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    const xMid = xFor(midnight);
    const vLine = document.createElementNS(svgNS, "line");
    vLine.setAttribute("x1", xMid);
    vLine.setAttribute("x2", xMid);
    vLine.setAttribute("y1", margin.top);
    vLine.setAttribute("y2", height - margin.bottom);
    vLine.setAttribute("stroke", `rgba(${color}, 0.3)`);
    vLine.setAttribute("stroke-width", "1.2");
    vLine.setAttribute("stroke-width", 2);
    svg.appendChild(vLine);

    // now line
    const xNowTime = xFor(new Date(data[currentIndex].start_time));
    const vLine2 = document.createElementNS(svgNS, "line");
    vLine2.setAttribute("x1", xNowTime);
    vLine2.setAttribute("x2", xNowTime);
    vLine2.setAttribute("y1", margin.top);
    vLine2.setAttribute("y2", height - margin.bottom);
    vLine2.setAttribute("stroke", `rgba(${color}, 0.5)`);
    vLine2.setAttribute("stroke-width", "1.2");
    vLine2.setAttribute("stroke-dasharray", "3 3");
    vLine2.setAttribute("stroke-width", 2);
    svg.appendChild(vLine2);

    // labels today, tomorrow , yesterday
    const yLabel = margin.top - 15;
    if (hasTomorrow) {
      const leftLabel = document.createElementNS(svgNS, "text");
      leftLabel.setAttribute("x", xMid - innerW / 4);
      leftLabel.setAttribute("y", yLabel);
      leftLabel.setAttribute("fill", "var(--card-text)");
      leftLabel.setAttribute("font-size", "12px");
      leftLabel.setAttribute("font-weight", "600");
      leftLabel.setAttribute("text-anchor", "middle");
      leftLabel.textContent = (now >= new Date(data[Math.round(data.length/2)].start_time)) ? localize("editor_start_yesterday", lang) : localize("editor_start_today", lang);
      svg.appendChild(leftLabel);
      const rightLabel = document.createElementNS(svgNS, "text");
      rightLabel.setAttribute("x", xMid + innerW / 4);
      rightLabel.setAttribute("y", yLabel);
      rightLabel.setAttribute("fill", "var(--card-text)");
      rightLabel.setAttribute("font-size", "12px");
      rightLabel.setAttribute("font-weight", "600");
      rightLabel.setAttribute("text-anchor", "middle");
      rightLabel.textContent = (now >= new Date(data[Math.round(data.length/2)].start_time)) ? localize("editor_start_today", lang) : localize("editor_start_tomorrow", lang);
      svg.appendChild(rightLabel);
    } else {
      const todayLabel = document.createElementNS(svgNS, "text");
      todayLabel.setAttribute("x", margin.left + innerW / 2);
      todayLabel.setAttribute("y", yLabel);
      todayLabel.setAttribute("fill", "var(--card-text)");
      todayLabel.setAttribute("font-size", "12px");
      todayLabel.setAttribute("font-weight", "600");
      todayLabel.setAttribute("text-anchor", "middle");
      todayLabel.textContent = (start.getDate() === now.getDate() - 1) ? localize("editor_start_yesterday", lang) : localize("editor_start_today", lang);
      svg.appendChild(todayLabel);
    }
    if (now >= start && now <= end) {

      const cx = xFor(new Date(data[currentIndex].start_time))
      const cy = yFor(data[currentIndex].price_per_kwh * 100)

      const minPrice = Math.min(...parsed.map(pt => pt.cent)) / 100;
      const maxPrice = Math.max(...parsed.map(pt => pt.cent)) / 100;
      const currentColor = this._getColorForPrice(data[currentIndex].price_per_kwh, minPrice, maxPrice);
      const circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", cx);
      circle.setAttribute("cy", cy);
      circle.setAttribute("r", 8);
      circle.setAttribute("fill", `rgba(${toRgbString(currentColor)}, 0.4`);
      svg.appendChild(circle);

      const circle2 = document.createElementNS(svgNS, "circle");
      circle2.setAttribute("cx", cx);
      circle2.setAttribute("cy", cy);
      circle2.setAttribute("r", 4);
      circle2.setAttribute("fill", "#ffffff");
      svg.appendChild(circle2);

      const circle3 = document.createElementNS(svgNS, "circle");
      circle3.setAttribute("cx", cx);
      circle3.setAttribute("cy", cy);
      circle3.setAttribute("r", 2);
      circle3.setAttribute("fill", currentColor);
      svg.appendChild(circle3);

    }

    const markMinMax = (svg, points, dayStart, dayEnd) => {
      const dayPoints = points.filter(p => p.time >= dayStart && p.time < dayEnd);
      if (dayPoints.length === 0) return;

      const minP = dayPoints.reduce((a, b) => a.v < b.v ? a : b);
      const maxP = dayPoints.reduce((a, b) => a.v > b.v ? a : b);

      const minPrice = Math.min(...parsed.map(pt => pt.cent)) / 100;
      const maxPrice = Math.max(...parsed.map(pt => pt.cent)) / 100;

      [minP, maxP].forEach(p => {
        const yOffset = p.v > average ? p.y - 8 : p.y + 14;
        const priceInKwh = p.v / 100;
        const color = this._getColorForPrice(priceInKwh, minPrice, maxPrice);
        // Invert color for inner circle
        const oppositeEnd = p.v > average ? minPrice : maxPrice;
        const color2 = this._getColorForPrice(oppositeEnd, minPrice, maxPrice);

        const circle = document.createElementNS(svgNS, "circle");
        circle.setAttribute("cx", p.x);
        circle.setAttribute("cy", p.y);
        circle.setAttribute("r", 5);
        circle.setAttribute("fill", color);
        circle.setAttribute("opacity", "0.85");
        svg.appendChild(circle);


        const circle2 = document.createElementNS(svgNS, "circle");
        circle2.setAttribute("cx", p.x);
        circle2.setAttribute("cy", p.y);
        circle2.setAttribute("r", 2);
        circle2.setAttribute("fill", color2);
        circle2.setAttribute("opacity", "0.85");
        svg.appendChild(circle2);

        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", p.x);
        text.setAttribute("y", yOffset);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", "var(--card-text)");
        text.setAttribute("font-size", "13px");
        text.setAttribute("font-weight", "600");
        text.textContent = p.v.toFixed(1);
        svg.appendChild(text);
      });
    };
    
   // phases
    let index = 0;
    if (this.config.price_optimization?.cheap_times === true) {
      const cheapHighlightColor = this._getCheapHighlightColor();
      const labelsByStart = {}; 
    
      for (const [day, intervals] of Object.entries(dataIntervalls)) {
        for (const { start, end } of intervals) {
          const startDate = new Date(start);
          const endDate = new Date(end);
          const xStart = xFor(startDate);
          const xEnd = xFor(endDate);
    
          const rect = document.createElementNS(svgNS, "rect");
          rect.setAttribute("x", xStart);
          rect.setAttribute("y", margin.top);
          rect.setAttribute("width", xEnd - xStart);
          rect.setAttribute("height", height - margin.bottom - margin.top);
          rect.setAttribute("fill", cheapHighlightColor);
          rect.setAttribute("fill-opacity", "0.2");
          svg.insertBefore(rect, svg.firstChild);
    

          const key = startDate.getTime(); 
          if (!labelsByStart[key]) {
            labelsByStart[key] = [];
          }
          labelsByStart[key].push(++index);
        }
      }
    

      for (const [key, indices] of Object.entries(labelsByStart)) {
        const startDate = new Date(Number(key));
        const label = document.createElementNS(svgNS, "text");
        label.setAttribute("x", xFor(startDate) + 5);
        label.setAttribute("y", yFor(max) - 2);
        label.setAttribute("fill", "var(--card-text)");
        label.setAttribute("font-size", "10px");
        label.setAttribute("font-weight", "600");
        label.setAttribute("text-anchor", "middle");
        label.textContent = "(" + indices.join(", ") + ")";
        svg.appendChild(label);
      }
    }
    

    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(todayStart);
    todayEnd.setDate(todayEnd.getDate() + 1);

    const tomorrowStart = new Date(todayEnd);
    const tomorrowEnd = new Date(tomorrowStart);
    tomorrowEnd.setDate(tomorrowEnd.getDate() + 1);

    markMinMax(svg, pts, todayStart, todayEnd);
    markMinMax(svg, pts, tomorrowStart, tomorrowEnd);

    // Add invisible hover areas for tooltips
    data.forEach((d, i) => {
      const startTime = new Date(d.start_time);
      const endTime = new Date(d.end_time || new Date(startTime.getTime() + 3600000));
      const xStart = xFor(startTime);
      const xEnd = xFor(endTime);
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", xStart);
      rect.setAttribute("y", margin.top);
      rect.setAttribute("width", xEnd - xStart);
      rect.setAttribute("height", innerH);
      rect.setAttribute("fill", "transparent");
      rect.setAttribute("cursor", "pointer");
      rect.setAttribute("data-index", i);
      
      const timeStr = `${String(startTime.getHours()).padStart(2, '0')}:${String(startTime.getMinutes()).padStart(2, '0')}`;
      const priceStr = ((d.price_per_kwh * 100).toFixed(1)).replace('.', ',').replace(/,0$/, '');
      
      rect.addEventListener("mouseenter", (e) => {
        this._showTooltip(e, timeStr, priceStr, this._getCurrency(lang));
      });
      rect.addEventListener("mousemove", (e) => {
        this._moveTooltip(e);
      });
      rect.addEventListener("mouseleave", () => {
        this._hideTooltip();
      });
      
      svg.appendChild(rect);
    });

    return svg;

  }


  _setDayView(offset) {
    if (this._dayOffset !== offset) {
      this._dayOffset = offset;
      this.selectedIndex = undefined;
      this.requestUpdate();
    }
  }
  

  // --------------------
  //NO DATA
  //---------------------   
  _renderNoData(lang) {
    return html`
            <div class="ticker-container">
                <svg class="ticker-svg" viewBox="0 0 480 60">
                    <polyline points="0,30 40,30 60,10 80,50 100,30 140,30 160,20 180,40 200,30 240,30 260,10 280,50 300,30 340,30 360,20 380,40 400,30 440,30 460,15 480,45"/>
                </svg>
            </div>
            <div class="no-data-text">${localize("no_data", lang)}</div>
            ${this.config.navigation_settings?.day_switch ? this._renderToggler(lang) : ""}
        `;
  }

  // --------------------
  //NO PRICES
  //---------------------   
  _renderNoPrices(lang) {
    return html`<div>${localize("no_data_prices", lang)}</div>`;
  }


  // --------------------
  //NO ATTRIBUTE
  //---------------------   
  _renderNoAttributes(lang) {
    return html`<div>${localize("no_data_attributes", lang)}</div>`;
  }

  // --------------------
  //TOGGLER
  //---------------------   
  _renderToggler(lang) {
    return html`
      <div class="day-toggle no-tap">
        <div class="period-control">
          <button class="${this._dayOffset === 0 ? "active" : ""}" @click=${() => this._setDayView(0)}>
            ${localize("editor_start_today", lang)}
          </button>
          <button class="${this._dayOffset === 1 ? "active" : ""}" @click=${() => this._setDayView(1)}>
            ${localize("editor_start_tomorrow", lang)}
          </button>
          <button class="${this._dayOffset === 2 ? "active" : ""}" @click=${() => this._setDayView(2)}>
            ${localize("editor_start_now", lang)}
          </button>
        </div>
      </div>
    `;
  }

  // --------------------
  //SLIDER
  //---------------------
  _renderSlider(data, currentIndex) {
    return html`
      <div class="slider-container no-tap">
        <input type="range" min="0" max="${data.length - 1}" .value="${currentIndex}" @input="${this._onSliderChange}" />
      </div>
    `;
  }
  

  // --------------------
  //CHEAPTIMES
  //---------------------
  _renderCheapTimes(futurePhases, data, selectedIndex, hideCurrentPrice = false) {
    const locale = this._hass?.locale?.language || this._lang;
    const formatTime = (date) =>
      date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hour12: false });
    const ranges = Object.values(futurePhases).flatMap((phases) =>
      phases.map((phase) => {
        const start = new Date(phase.start);
        const end = new Date(phase.end);
        return `${formatTime(start)}–${formatTime(end)}`;
      })
    );

    const selected = data[selectedIndex];
    const selectedTime = selected
      ? formatTime(new Date(selected.start_time))
      : "";
    const selectedPrice = selected
      ? `${((selected.price_per_kwh * 100).toFixed(1)).replace(".", ",")} ${this._getCurrency(this._lang)}`
      : "";
    const selectedLabel = [selectedTime, selectedPrice].filter(Boolean).join(" · ");
    const accessibleLabel = [
      selectedLabel,
      ranges.length ? `${localize("label_cheap", this._lang)}: ${ranges.join(", ")}` : "",
    ].filter(Boolean).join(". ");
    if (!accessibleLabel) return html``;

    return html`
      <div class="cheap-times-summary ${hideCurrentPrice ? 'no-current' : ''}" role="note" aria-label="${accessibleLabel}" title="${accessibleLabel}">
        ${!hideCurrentPrice ? html`<span class="current-price-summary" aria-live="polite">${selectedLabel}</span>` : ''}
        ${ranges.length ? html`
          <span class="cheap-times-icon">🍃</span>
          <strong class="cheap-times-label">${localize("label_cheap", this._lang)}</strong>
          <div class="cheap-times-ranges">
            ${ranges.map((range) => html`<span class="cheap-time-chip">${range}</span>`)}
          </div>
        ` : ""}
      </div>
    `;
  }


  // --------------------
  //TIMELINE
  //---------------------
  // Renders the "now" marker (now mode) and the tomorrow boundary divider
  // (any view whose window spans into the next day). Absolutely positioned
  // inside the rail container.
  _renderNowOverlay(data, lang) {
    if (!data || data.length < 2) return "";
    const first = new Date(data[0].start_time).getTime();
    const last = new Date(data[data.length - 1].end_time ?? data[data.length - 1].start_time).getTime();
    const total = last - first;
    if (total <= 0) return "";

    // Tomorrow boundary: first slot whose day differs from today
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let boundaryTime = null;
    for (const item of data) {
      const d = new Date(item.start_time); d.setHours(0, 0, 0, 0);
      if (d.getTime() !== today.getTime()) {
        boundaryTime = new Date(item.start_time).getTime();
        break;
      }
    }

    let parts = html``;
    if (this._dayOffset === 2) {
      const now = Date.now();
      if (now > first && now < last) {
        const pct = Math.max(0, Math.min(100, ((now - first) / total) * 100));
        parts = html`${parts}<div class="now-marker" style="left:${pct}%"><span>${localize("label_now", lang)}</span></div>`;
      }
    }
    if (boundaryTime != null) {
      const pct = Math.max(0, Math.min(100, ((boundaryTime - first) / total) * 100));
      parts = html`${parts}<div class="day-divider" style="left:${pct}%"><span>${localize("label_tomorrow_divider", lang)}</span></div>`;
    }
    return parts;
  }

  // Scale labels that match the actual data window (in now mode the window
  // does not start at 00:00).
  _renderScaleLabels(data) {
    if (this._dayOffset !== 2) {
      return [0, 6, 12, 18, 24].map((h) => `${String(h).padStart(2, "0")}:00`);
    }
    const first = new Date(data[0].start_time).getTime();
    const last = new Date(data[data.length - 1].end_time ?? data[data.length - 1].start_time).getTime();
    const total = last - first;
    if (total <= 0) return [0, 6, 12, 18, 24].map((h) => `${String(h).padStart(2, "0")}:00`);
    const locale = this._hass?.locale?.language || this._lang;
    const labels = [];
    for (let i = 0; i < 5; i++) {
      const t = first + total * (i / 4);
      labels.push(new Date(t).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hour12: false }));
    }
    return labels;
  }

  _renderTimeline(data, currentIndex, avg, lang) {
    const current = data[currentIndex];
    const { min, max } = this._getPriceRange(data);
    const tiers = getPriceTiers(data);
    const windowHours = Math.max(1, Math.min(24, Number(this.config.window_hours) || 2));
    const notBefore = [0, 2].includes(this._dayOffset) ? Date.now() : 0;
    const cheapest = this._getCheapestWindow(data, windowHours, notBefore);
    const locale = this._hass?.locale?.language || lang;
    const unit = this._hass?.states?.[this.config.price]?.attributes?.unit_of_measurement || "EUR/kWh";
    const isEuroPerKwh = unit === "EUR/kWh" || unit === "€/kWh";
    const unitSymbol = isEuroPerKwh ? "€" : "";
    const unitSuffix = isEuroPerKwh ? "/kWh" : unit;
    const formatPrice = (value) =>
      new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(value);
    const formatTime = (timestamp) =>
      new Date(timestamp).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hour12: false });
    const cheapestRange = cheapest
      ? `${formatTime(cheapest.start)} – ${formatTime(cheapest.end)}`
      : localize("no_upcoming_window", lang);

    return html`
      <div class="dynamic-summary">
        <div class="current-price-panel">
          <div class="hero-price">
            ${unitSymbol} ${formatPrice(current.price_per_kwh)}
            <small>${unitSuffix}</small>
          </div>
          <div class="summary-label">${localize("label_current_price", lang)}</div>
          <div class="current-period">${this._getDataTimeLabel(data, currentIndex)}</div>
        </div>
        <div class="cheapest-panel">
          <div class="summary-label"><span class="leaf">🍃</span>${localize("label_cheapest_window", lang).replace("{hours}", windowHours)}</div>
          <div class="cheapest-range">${cheapestRange}</div>
          ${cheapest ? html`
            <div class="cheapest-price">${unitSymbol} ${formatPrice(cheapest.average)} ${unitSuffix}</div>
          ` : ""}
        </div>
      </div>
      <div class="timeline-labels">
        <span>${localize("label_cheap", lang)}</span>
        <span>${localize("label_normal", lang)}</span>
        <span>${localize("label_expensive", lang)}</span>
      </div>
      <div class="timeline" @mouseleave=${this._hideTooltip}>
        ${this._renderNowOverlay(data, lang)}
        ${data.map((item, index) => {
          const ratio = max === min ? 0.55 : (item.price_per_kwh - min) / (max - min);
          const height = 22 + ratio * 78;
          const tone = tiers[index];
          const isCheapest = cheapest &&
            new Date(item.start_time).getTime() < cheapest.end &&
            new Date(
              item.end_time ||
              data[index + 1]?.start_time ||
              new Date(item.start_time).getTime() + 60 * 60 * 1000
            ).getTime() > cheapest.start;
          const faded = index < currentIndex ? "faded" : "";
          const timeStr = formatTime(item.start_time);
          return html`
            <div
              class="slot ${tone} ${isCheapest ? "selected" : ""} ${faded}"
              style="height:${height}%; --cheap-highlight-color:${this._getCheapHighlightColor()}"
              title="${timeStr} - ${formatPrice(item.price_per_kwh)} ${unitSuffix}"
              @mouseenter=${(event) => this._showTooltip(event, timeStr, formatPrice(item.price_per_kwh), unitSuffix)}
              @mousemove=${(event) => this._moveTooltip(event)}
            ></div>
          `;
        })}
      </div>
      <div class="scale">
        ${this._renderScaleLabels(data).map((label) => html`<span>${label}</span>`)}
      </div>
      <div class="dynamic-legend">
        <span><i class="legend-dot cheap"></i>${localize("label_cheap", lang)}</span>
        <span><i class="legend-dot normal"></i>${localize("label_normal", lang)}</span>
        <span><i class="legend-dot expensive"></i>${localize("label_expensive", lang)}</span>
      </div>
    `;
  }

  _renderClassicTimeline(data, currentIndex, lang) {
    const current = data[currentIndex];
    const { min, max } = this._getPriceRange(data);
    const tiers = getPriceTiers(data);
    const windowHours = Math.max(1, Math.min(24, Number(this.config.window_hours) || 2));
    const cheapest = this._getCheapestWindow(
      data,
      windowHours,
      [0, 2].includes(this._dayOffset) ? Date.now() : 0
    );
    const locale = this._hass?.locale?.language || lang;
    const sourceUnit = this._hass?.states?.[this.config.price]?.attributes?.unit_of_measurement || "EUR/kWh";
    const isEuroPerKwh = sourceUnit === "EUR/kWh" || sourceUnit === "€/kWh";
    const unitSymbol = isEuroPerKwh ? "€" : "";
    const unit = isEuroPerKwh ? "/kWh" : sourceUnit;
    const formatPrice = (value) =>
      new Intl.NumberFormat(locale, {
        minimumFractionDigits: isEuroPerKwh ? 3 : 2,
        maximumFractionDigits: isEuroPerKwh ? 3 : 2,
      }).format(value);
    const formatTime = (timestamp) =>
      new Date(timestamp).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hour12: false });
    const cheapestRange = cheapest
      ? `${formatTime(cheapest.start)} – ${formatTime(cheapest.end)}`
      : localize("no_upcoming_window", lang);
    const dayLabel = this._dayOffset === 1
      ? localize("label_tomorrow_price", lang)
      : this._dayOffset === 2
        ? localize("editor_start_now", lang)
        : localize("label_today_price", lang);

    return html`
      <div class="classic-timeline">
        <div class="classic-header">
          <div class="classic-current">
            <div class="classic-period">${this._getDataTimeLabel(data, currentIndex)}</div>
            <div class="classic-price">${unitSymbol} ${formatPrice(current.price_per_kwh)}<small>${unit}</small></div>
          </div>
          <div class="classic-range">
            <div class="classic-range-label">${dayLabel}</div>
            <div>${unitSymbol} ${formatPrice(min)} – ${unitSymbol} ${formatPrice(max)} ${unit}</div>
          </div>
        </div>
        <div class="classic-rail" @mouseleave=${this._hideTooltip}>
          ${this._renderNowOverlay(data, lang)}
          ${data.map((item, index) => {
            const start = new Date(item.start_time).getTime();
            const end = new Date(
              item.end_time ||
              data[index + 1]?.start_time ||
              start + 60 * 60 * 1000
            ).getTime();
            const isCheapest = cheapest && start < cheapest.end && end > cheapest.start;
            const time = formatTime(item.start_time);
            return html`
              <div
                class="classic-segment ${tiers[index]} ${isCheapest ? "selected" : ""} ${index === currentIndex ? "current" : ""}"
                style="--cheap-highlight-color:${this._getCheapHighlightColor()}"
                title="${time} - ${formatPrice(item.price_per_kwh)} ${unitSymbol}${unit}"
                @mouseenter=${(event) => this._showTooltip(event, time, formatPrice(item.price_per_kwh), `${unitSymbol}${unit}`)}
                @mousemove=${(event) => this._moveTooltip(event)}
              ></div>
            `;
          })}
        </div>
        <div class="classic-scale">
          ${this._renderScaleLabels(data).map((label) => html`<span>${label}</span>`)}
        </div>
        ${cheapest ? html`
          <div class="classic-cheapest">
            🍃 ${localize("label_cheapest_window", lang).replace("{hours}", windowHours)}:
            ${cheapestRange} · ${unitSymbol} ${formatPrice(cheapest.average)} ${unit}
          </div>
        ` : html`<div class="classic-cheapest">🍃 ${cheapestRange}</div>`}
      </div>
    `;
  }

  // --------------------
  //CIRCLE
  //---------------------
  _renderCircle(data, currentIndex, avg, lang) {
    const currentData = data[currentIndex];
    let currentPrice = currentData.price_per_kwh;
    const formattedPrice = (currentPrice * 100).toFixed(0);
    currentPrice = this._roundCent(currentPrice);
    const radius = 65;
    const minPrice = Math.min(...data.map(d => d.price_per_kwh));
    const maxPrice = Math.max(...data.map(d => d.price_per_kwh));
    const rawRatio = (currentPrice - minPrice) / (maxPrice - minPrice || 1);
    const ratio = 0.05 + rawRatio * 0.9;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - ratio);
    const circleColor = this._getColorForPrice(currentPrice, minPrice, maxPrice);
    const timeLabel = this._getDataTimeLabel(data, currentIndex);

    return html`
            <div class="circle-container">
                <svg width="150" height="150">
                    <circle cx="75" cy="75" r="${radius}" stroke="var(--card-dot)" stroke-width="10" fill="none" opacity="0.2"></circle>
                    <circle cx="75" cy="75" r="${radius}" stroke="${circleColor}" stroke-width="10" fill="none"
                        stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" stroke-linecap="round"></circle>
                </svg>
                <div class="circle-text">
                    <div class="price">
                        <span class="value">${formattedPrice}</span>
                        <span class="unit">${this._getCurrency(lang)}</span>
                    </div>
                    <div class="time">${timeLabel}</div>
                </div>
            </div>
        `;
  }

  // --------------------
  //BAR
  //---------------------
  _renderBar(data, dataIntervalls, currentIndex, avg, lang) {
    const { min, max } = this._getPriceRange(data);
    const currentPrice = data[currentIndex].price_per_kwh;
    const formattedPrice = ((currentPrice * 100).toFixed(1))
      .replace('.', ',')
      .replace(/,0$/, '');
    const currentTime = new Date(data[currentIndex].start_time);
    const timeStr = `${String(currentTime.getHours()).padStart(2, '0')}:${String(currentTime.getMinutes()).padStart(2, '0')}`;

    // Calculate cheap intervals for highlighting
    const cheapFlags = this.config.price_optimization?.cheap_times 
      ? this._getCheapIntervalsForBar(data, dataIntervalls) 
      : [];

    return html`
      <div class="bar-container">
        <div class="bar-header">
          <div class="bar-title">${localize("label_price", lang)}</div>
          <div class="bar-current-price">
            <span class="bar-price">${formattedPrice} ${this._getCurrency(lang)}</span>
            <span class="bar-time">${timeStr}</span>
          </div>
        </div>
        
        <div class="bars-wrapper" @mouseleave=${this._hideTooltip}>
          ${this._renderNowOverlay(data, lang)}
          ${data.map((d, i) => {
            const height = ((d.price_per_kwh - min) / (max - min || 1)) * 100;
            const color = this._getColorForPrice(d.price_per_kwh, min, max);
            const isCurrent = i === currentIndex;
            const time = new Date(d.start_time);
            const timeStr = `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`;
            const priceStr = ((d.price_per_kwh * 100).toFixed(1)).replace('.', ',').replace(/,0$/, '');
            
            return html`
              <div 
                class="bar ${isCurrent ? 'current' : ''}" 
                style="height: ${height}%; background-color: ${color};"
                @mouseenter=${(e) => this._showTooltip(e, timeStr, priceStr, this._getCurrency(lang))}
                @mousemove=${(e) => this._moveTooltip(e)}
              ></div>
            `;
          })}
          ${cheapFlags.map(interval => html`
            <div 
              class="cheap-highlight" 
              style="left: ${(interval.start / data.length) * 100}%; width: ${((interval.end - interval.start + 1) / data.length) * 100}%"
            ></div>
          `)}
        </div>
        
        <div class="bar-labels">
          ${data.map((d, i) => {
            const time = new Date(d.start_time);
            const hour = time.getHours();
            const showLabel = i === 0 || hour % 3 === 0 || i === data.length - 1;
            return html`
              <div class="bar-label ${i === currentIndex ? 'highlight' : ''}">
                ${showLabel ? String(hour).padStart(2, '0') : ''}
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  _renderBlocks(data, dataIntervalls, currentTimeIndex, avg, lang) {
    const currency = this._getCurrency(lang);
    const cheapHighlightColor = this._getCheapHighlightColor();
    
    // Get min/max for color calculation
    const prices = data.map(d => d.price_per_kwh);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    
    // Get cheap intervals
    const cheapIntervals = this._getCheapIntervalsForBar(data, dataIntervalls);
    const cheapSet = new Set();
    cheapIntervals.forEach(interval => {
      for (let i = interval.start; i <= interval.end; i++) {
        cheapSet.add(i);
      }
    });
    
    return html`
      <div class="blocks-container" @mouseleave=${() => this._hideTooltip()}>
        <div class="blocks-row">
          ${this._renderNowOverlay(data, lang)}
          ${data.map((d, i) => {
              const globalIndex = i;
              const isCurrent = globalIndex === currentTimeIndex;
              const isCheap = cheapSet.has(globalIndex);
              
              // Get color based on price using the same method as other views
              let color = this._getColorForPrice(d.price_per_kwh, min, max);
              const cheapOutline = isCheap ? `inset 0 0 0 2px ${cheapHighlightColor}` : 'none';
              
              const time = new Date(d.start_time);
              const timeStr = `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`;
              const priceStr = ((d.price_per_kwh * 100).toFixed(1)).replace('.', ',').replace(/,0$/, '');
              
              return html`
                <div 
                  class="block ${isCurrent ? 'current' : ''}" 
                  style="background: ${color}; box-shadow: ${cheapOutline};"
                  @mouseenter=${(e) => this._showTooltip(e, timeStr, priceStr, currency)}
                  @mousemove=${(e) => this._moveTooltip(e)}
                  @pointerup=${(e) => this._showTooltip(e, timeStr, priceStr, currency)}
                ></div>
              `;
            })}
        </div>
        
        <div class="blocks-time-labels">
          ${data.map((d, i) => {
            const time = new Date(d.start_time);
            const hour = time.getHours();
            const showLabel = hour % 4 === 0;
            return html`
              <div class="time-label">${showLabel ? String(hour).padStart(2, '0') : ''}</div>
            `;
          })}
        </div>
      </div>
    `;
  }

  _hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  }

  _getCheapIntervalsForBar(data, dataIntervalls) {
    if (!dataIntervalls || Object.keys(dataIntervalls).length === 0) return [];
    
    const intervals = [];
    for (const [day, phases] of Object.entries(dataIntervalls)) {
      for (const phase of phases) {
        const startTime = new Date(phase.start);
        const endTime = new Date(phase.end);
        
        let startIdx = -1, endIdx = -1;
        data.forEach((d, i) => {
          const t = new Date(d.start_time);
          if (t >= startTime && startIdx === -1) startIdx = i;
          if (t < endTime) endIdx = i;
        });
        
        if (startIdx !== -1 && endIdx !== -1) {
          intervals.push({ start: startIdx, end: endIdx });
        }
      }
    }
    return intervals;
  }

  _getCheapHighlightColor() {
    const configured = this.config?.price_optimization?.cheapest_hour_color || this.config?.cheapest_hour_color;
    const uiColorMap = {
      red: "#f44336",
      pink: "#e91e63",
      purple: "#9c27b0",
      "deep-purple": "#673ab7",
      indigo: "#3f51b5",
      blue: "#2196f3",
      "light-blue": "#03a9f4",
      cyan: "#00bcd4",
      teal: "#009688",
      green: "#4caf50",
      "light-green": "#8bc34a",
      lime: "#cddc39",
      yellow: "#ffeb3b",
      amber: "#ffc107",
      orange: "#ff9800",
      "deep-orange": "#ff5722",
      brown: "#795548",
      grey: "#9e9e9e",
      "blue-grey": "#607d8b",
      black: "#000000",
      white: "#ffffff",
    };

    if (typeof configured === "string") {
      const trimmed = configured.trim();
      const normalized = trimmed.toLowerCase().replace(/\s+/g, "-");
      const resolved = uiColorMap[normalized] || trimmed;
      if (resolved && window.CSS?.supports?.("color", resolved)) {
        return resolved;
      }
      if (trimmed && window.CSS?.supports?.("color", trimmed)) {
        return trimmed;
      }
    }
    return "var(--cheap-highlight-color, var(--success-color, var(--state-icon-active-color, var(--green-color, var(--turquoise)))))";
  }

  _getGraphPeriodHours() {
    const configured = this.config?.display_settings?.graph_hours ?? this.config?.graph_hours;
    const parsed = Number(configured);
    if (!Number.isFinite(parsed)) return 48;
    return Math.max(1, Math.min(72, Math.round(parsed)));
  }

  _getGraphStartFrom() {
    const configured = this.config?.display_settings?.graph_start_from ?? this.config?.graph_start_from;
    return configured === true || configured === "now" ? "now" : "midnight";
  }

  _filterGraphDataByPeriod(data) {
    if (!Array.isArray(data) || data.length === 0) return data;

    const hours = this._getGraphPeriodHours();
    const now = new Date();
    const start = this._getGraphStartFrom() === "midnight"
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
      : now;
    const end = new Date(start.getTime() + hours * 60 * 60 * 1000);

    const futureData = data.filter((item) => {
      const point = new Date(item.start_time);
      return point >= start && point <= end;
    });

    // Fallback to original data if the configured time window has no entries.
    return futureData.length > 0 ? futureData : data;
  }

  _showTooltip(e, time, price, currency) {
    // Remove existing tooltip
    this._hideTooltip();
    
    // Create new tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'price-tooltip visible';
    tooltip.innerHTML = `<strong>${time}</strong> • ${price} ${currency}`;
    tooltip.id = 'price-tooltip';
    
    // Add to shadow root
    this.shadowRoot.appendChild(tooltip);
    
    // Position tooltip
    this._positionTooltip(e, tooltip);
  }

  _positionTooltip(e, tooltip) {
    const tooltipRect = tooltip.getBoundingClientRect();
    
    // Use mouse position for tooltip placement
    let left = e.clientX - (tooltipRect.width / 2);
    let top = e.clientY - tooltipRect.height - 12;
    
    // Keep within viewport
    if (left < 10) left = 10;
    if (left + tooltipRect.width > window.innerWidth - 10) {
      left = window.innerWidth - tooltipRect.width - 10;
    }
    if (top < 10) {
      // If no space above, show below
      top = e.clientY + 12;
    }
    
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  _moveTooltip(e) {
    const tooltip = this.shadowRoot?.querySelector('#price-tooltip');
    if (tooltip) {
      this._positionTooltip(e, tooltip);
    }
  }

  _hideTooltip() {
    const tooltip = this.shadowRoot?.querySelector('#price-tooltip');
    if (tooltip) {
      tooltip.remove();
    }
  }

  // --------------------
  //CHART
  //---------------------
  _renderChart(data, dataIntervalls, currentIndex, avg, lang) {
    const circleColor = data[currentIndex].price_per_kwh > avg ? "var(--orange)" : "var(--turquoise)";
    return html`
                <div class="graph-summary">
                    <h3 style="margin: 0px">${localize("label_average_price", lang)}: <span id="avgText">${(avg * 100).toFixed(1)} ${this._getCurrency(lang)}</span></h3>
                    <h5 style="margin: 0px; color:${circleColor}">${localize("label_price", lang)}: <span>${(data[currentIndex].price_per_kwh * 100).toFixed(1)} ${this._getCurrency(lang)} (${this._getDataTimeLabel(data, currentIndex)})</span></h5>
                </div>
                ${this._generateChart(data, dataIntervalls, currentIndex, avg * 100, lang)}
          `
      ;
  }

  _renderCardHeading() {
    const configuredTitle = typeof this.config.title === "string" ? this.config.title.trim() : "";
    const icon = typeof this.config.icon === "string" ? this.config.icon.trim() : "";
    if (!configuredTitle && !icon) return html``;

    return html`
      <div class="dynamic-heading">
        <div class="dynamic-title">
          ${icon ? html`<ha-icon icon="${icon}"></ha-icon>` : ""}
          ${configuredTitle ? html`<span class="title-text">${configuredTitle}</span>` : ""}
        </div>
      </div>
    `;
  }

  // ---------------------
  // RENDER
  // ---------------------
  render() {
    if (!this._hass) return html``;
    const lang = this._lang;

    if (!this.config?.price) {
      return html`<ha-card><div style="padding: 16px">${localize("missing_price", lang)}</div></ha-card>`;
    }

    const entity = this._hass.states[this.config.price];

    //read average parameter
    let avg = undefined;
    const avgTemp = this.config.average;
    if (avgTemp && this._hass.states[avgTemp]) {
      avg = parseFloat(this._hass.states[avgTemp].state);
    } else if (!isNaN(parseFloat(avgTemp))) {
      avg = parseFloat(avgTemp);
    }

    const hasPriceData = [
      entity?.attributes?.data,
      entity?.attributes?.prices,
      entity?.attributes?.raw_today,
      entity?.attributes?.raw_tomorrow,
    ].some(Array.isArray);
    if (!entity || !hasPriceData) {
      return html`<ha-card>${this._renderNoAttributes(lang)}</ha-card>`;
    }

    let offset = (this.config.view === "graph") ? 3 : this._dayOffset;
    let data = this._getDataForOffset(entity, offset);

    if (this.config.view === "graph") {
      data = this._filterGraphDataByPeriod(data);
    }
    //calculate average
    if (avg === undefined) {
      avg = this._calculateAveragePrice(data);
    }

    // no data
    if (!data.length) {
      return html`<ha-card>${this._renderNoData(lang)}</ha-card>`;
    }
    // no price per kwh attribute or wrong format
    if (!this._hasPriceData(data)) {
      return html`<ha-card>${this._renderNoPrices(lang)}</ha-card>`;
    }

    const isOverview = ["overview", "timeline"].includes(this.config.view);
    const supportsSlider = ["overview", "timeline", "bar", "blocks", "circle", "graph"].includes(this.config.view);
    const sliderEnabled = supportsSlider && this.config.display_settings?.slider;
    const resolvedIndex = sliderEnabled
      ? (typeof this.selectedIndex === "number" ? this.selectedIndex : this._getCurrentDataIndex(data, new Date()))
      : this._getCurrentDataIndex(data, new Date());
    const currentIndex = Math.max(0, Math.min(data.length - 1, resolvedIndex));

    let dataIntervalls;
    if(this.config.cheap_time_sources){
        dataIntervalls = this._buildGroupedTimeSlots(offset);
    }else{
        dataIntervalls = this._getCheapPhasesPerDay(data);
    }

    
    let cardContent;
    switch (this.config.view) {
      case "overview":
      case "timeline":
        cardContent = this._renderTimeline(data, currentIndex, avg, lang);
        break;
      case "classic_timeline":
        cardContent = this._renderClassicTimeline(data, currentIndex, lang);
        break;
      case "circle":
        cardContent = this._renderCircle(data, currentIndex, avg, lang);
        break;
      case "bar":
        cardContent = this._renderBar(data, dataIntervalls, currentIndex, avg, lang);
        break;
      case "blocks":
        const currentTimeIndex = [0, 2].includes(this._dayOffset)
          ? this._getCurrentDataIndex(data, new Date())
          : -1;
        cardContent = this._renderBlocks(data, dataIntervalls, currentTimeIndex, avg, lang);
        break;
      case "graph":
        cardContent = this._renderChart(data, dataIntervalls, currentIndex, avg, lang);
        break;
      default:
        cardContent = this._renderTimeline(data, currentIndex, avg, lang);
    }

    const showCheapPhases = this.config.price_optimization?.cheap_times === true &&
      ["bar", "blocks", "graph"].includes(this.config.view);
    const showPriceSummary = this.config.view === "blocks";
    const showDayToggle = this.config.navigation_settings?.day_switch &&
      this.config.view !== "graph";

    return html`
        <ha-card>
                <div class="card-content ${this._dayOffset === 2 ? "now-mode" : ""}">
                  ${this._renderCardHeading()}
                  <div class="card-main ${isOverview ? "overview-main" : ""}" @pointerup=${(ev) => this._onTap(ev)}>${cardContent}</div>
                  ${showCheapPhases || showPriceSummary
                    ? this._renderCheapTimes(showCheapPhases ? dataIntervalls : {}, data, currentIndex, this.config.view === "bar")
                    : ""}
                  ${showDayToggle ? this._renderToggler(lang) : ""}
                  ${sliderEnabled ? this._renderSlider(data, currentIndex) : ""}
                </div>
           </ha-card>
         `;
  }
  
  _onTap(ev) {
      const ignoreTags = ["BUTTON", "A", "INPUT", "SELECT", "TEXTAREA", "HA-SLIDER"];
      if (ignoreTags.includes(ev.target.tagName)) return;
      if (ev.target.closest(".no-tap")) return; 
      this._handleAction("tap");
  }
  
 _handleAction(actionType) {
      if (!this.config.tap_action || !this.config.tap_target) return;
      const event = new CustomEvent("hass-action", {
        bubbles: true,
        composed: true,
        detail: {
          config: {
            entity: this.config.tap_target,
            tap_action: this.config.tap_action,
          },
          action: actionType,
        },
      });
      this.dispatchEvent(event);
    }

  static getConfigElement() {
    return document.createElement("dynamic-price-card-editor");
  }

  static getStubConfig(hass) {
    return { price: getAutoDetectedPriceEntity(hass?.states ?? {}) };
  }

  getGridOptions() {
    return {
      columns: 12,
      rows: 6,
      min_columns: 3,
      max_columns: 12,
      min_rows: 2,
      max_rows: 8,
    };
  }

  getCardSize() {
    const view = this.config?.view ?? "overview";
    const baseSize = {
      overview: 6,
      timeline: 6,
      classic_timeline: 4,
      graph: 7,
      circle: 3,
      bar: 3,
      blocks: 3,
    }[view] ?? 6;

    const hasHeading =
      (typeof this.config?.title === "string" && this.config.title.trim()) ||
      (typeof this.config?.icon === "string" && this.config.icon.trim());

    return Math.max(2, baseSize - (hasHeading ? 0 : 1)) + (this.config?.display_settings?.slider ? 1 : 0);
  }
}

customElements.define("dynamic-price-card", PriceTimelineCard);

// ---------------------
// EDITOR
// ---------------------
class PriceTimelineEditor extends LitElement {
  static get properties() {
    return {
      _config: { type: Object },
      hass: { type: Object },
    };
  }

  setConfig(config) {
    const configuredView = config.view === "timeline" ? "overview" : config.view ?? "overview";
    this._config = {
      price: "",
      window_hours: 2,
      view: configuredView,
      currency: "",
      display_settings: {
        slider: false,
        graph_hours: 48,
        graph_start_from: false,
      },
      navigation_settings: {
        day_switch: true,
        start_view: "today",
        now_hours: 24,
      },
      price_optimization: {
        cheap_times: false,
        cheapest_hour_color: "",
      },
      appearance_settings: {
        theme: "theme",
        color_scheme: "default",
      },
      ...config,
      view: configuredView,
      price: config.price || config.entity || "",
    };
  }
  set hass(hass) {
    this._hass = hass;
    const states = hass?.states ?? {};
    if (states !== this._states) {
      this._states = states;
      this._dynamicPriceEntities = findDynamicPriceEntities(states);
    }
    this.requestUpdate();
  }


  _valueChanged(ev) {
    if (!this._config) return;
    const newData = ev.detail.value;

    const newConfig = {
      ...this._config,
      ...newData,
      price: Object.hasOwn(newData, "price")
        ? newData.price
        : this._config.price || this._config.entity || "",
      window_hours: newData.price_settings && Object.hasOwn(newData.price_settings, "window_hours")
        ? newData.price_settings.window_hours
        : this._config.window_hours,
      average: newData.price_settings && Object.hasOwn(newData.price_settings, "average")
        ? newData.price_settings.average
        : this._config.average,
      currency: newData.price_settings && Object.hasOwn(newData.price_settings, "currency")
        ? newData.price_settings.currency
        : this._config.currency,
      display_settings: {
        ...this._config.display_settings,
        ...newData.display_settings,
      },
      navigation_settings: {
        ...this._config.navigation_settings,
        ...newData.navigation_settings,
      },
      price_optimization: {
        ...this._config.price_optimization,
        ...newData.price_optimization,
      },
      appearance_settings: {
        ...this._config.appearance_settings,
        ...newData.appearance_settings,
      },
    };

    delete newConfig.price_settings;

    if (newData.display_settings?.view_mode) {
      newConfig.view = newData.display_settings.view_mode;
      delete newConfig.display_settings.view_mode;
    }

    this._config = newConfig;

    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      })
    );
  }


  render() {
    if (!this._config) return html``;
    const lang = this._hass?.language || "en";

    const mode = this._config.view === "timeline" ? "overview" : this._config.view || "overview";
    const hasCheapestWindow = ["overview", "classic_timeline"].includes(mode);
    const hasCurrencySetting = !hasCheapestWindow;
    const supportsSlider = ["overview", "timeline", "bar", "blocks", "circle", "graph"].includes(mode);
    const supportsCheapPhases = ["bar", "blocks", "graph"].includes(mode);
    const supportsCheapHighlight = ["overview", "classic_timeline", "bar", "blocks", "graph"].includes(mode);
    const supportsColorScheme = ["bar", "blocks", "circle", "graph"].includes(mode);
    const dynamicPriceEntities = this._dynamicPriceEntities ?? [];
    const configuredPrice = this._config.price || this._config.entity || "";
    const includeEntities = [...new Set([
      ...dynamicPriceEntities,
      ...(configuredPrice ? [configuredPrice] : []),
    ])];
    const priceSelector = dynamicPriceEntities.length
      ? { entity: { include_entities: includeEntities } }
      : { entity: { domain: "sensor" } };

    const schema = [
      { name: "price", selector: priceSelector },
      { name: "title", selector: { text: {} } },
      { name: "icon", selector: { icon: {} } },
      {
        name: "price_settings",
        type: "expandable",
        title: localize("editor_price_settings", lang),
        icon: "mdi:currency-eur",
        schema: [
          ...(hasCheapestWindow ? [
            { name: "window_hours", selector: { number: { min: 1, max: 24, step: 1, mode: "box" } } },
          ] : []),
          ...(mode === "graph" ? [
            { name: "average", selector: { number: { min: 0, max: 2, step: 0.001, mode: "box" } } },
          ] : []),
          ...(hasCurrencySetting ? [
            { name: "currency", selector: { text: {} } },
          ] : []),
        ],
      },

      // View & Display Settings
      {
        name: "display_settings",
        type: "expandable",
        title: localize("editor_display_settings", lang),
        icon: "mdi:monitor-eye",
        schema: [
          {
            name: "view_mode",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  { value: "overview", label: localize("editor_view_overview", lang) },
                  { value: "classic_timeline", label: localize("editor_view_classic_timeline", lang) },
                  { value: "bar", label: localize("editor_view_bar", lang) },
                  { value: "blocks", label: localize("editor_view_blocks", lang) },
                  { value: "circle", label: localize("editor_view_circle", lang) },
                  { value: "graph", label: localize("editor_view_graph", lang) },
                ],
              },
            },
          },
          ...(supportsSlider ? [
            { name: "slider", selector: { boolean: {} } },
          ] : []),
          ...(mode === "graph" ? [
            { name: "graph_start_from", selector: { boolean: {} } },
            { name: "graph_hours", selector: { number: { min: 1, max: 72, step: 1, mode: "box" } } },
          ] : []),
        ],
      },
      
      // Period Settings (not for graph - it always shows both days)
      ...(mode !== "graph" ? [{
        name: "navigation_settings",
        type: "expandable",
        title: localize("editor_navigation_settings", lang),
        icon: "mdi:calendar-clock",
        schema: [
          { name: "day_switch", selector: { boolean: {} } },
          {
            name: "start_view",
            selector: {
              select: {
                options: [
                  { value: "today", label: localize("editor_start_today", lang) },
                  { value: "tomorrow", label: localize("editor_start_tomorrow", lang) },
                  { value: "now", label: localize("editor_start_now", lang) },
                ],
              },
            },
          },
          {
            name: "now_hours",
            selector: {
              select: {
                options: [
                  { value: 24, label: localize("editor_now_hours_24", lang) },
                  { value: 48, label: localize("editor_now_hours_48", lang) },
                ],
              },
            },
            condition: { name: "start_view", equal: "now" },
          },
        ],
      }] : []),
      
      // Price Optimization
      ...(supportsCheapPhases || supportsCheapHighlight ? [{
        name: "price_optimization",
        type: "expandable",
        title: localize("editor_price_optimization", lang),
        icon: "mdi:cash-clock",
        schema: [
          ...(supportsCheapPhases ? [
            { name: "cheap_times", selector: { boolean: {} } },
          ] : []),
          ...(supportsCheapHighlight ? [{
            name: "cheapest_hour_color",
            selector: { ui_color: {} },
          }] : []),
        ],
      }] : []),
      
      // Theme & Appearance
      {
        name: "appearance_settings",
        type: "expandable",
        title: localize("editor_appearance_settings", lang),
        icon: "mdi:palette",
        schema: [
          {
            name: "theme",
            selector: {
              select: {
                options: [
                  { value: "light", label: localize("editor_theme_light", lang) },
                  { value: "dark", label: localize("editor_theme_dark", lang) },
                  { value: "theme", label: localize("editor_theme_system", lang) },
                ],
              },
            },
          },
          ...(supportsColorScheme ? [{
            name: "color_scheme",
            selector: {
              select: {
                options: Object.keys(PriceTimelineCard.colorSchemes).map(key => ({
                  value: key,
                  label: PriceTimelineCard.colorSchemes[key].name,
                })),
              },
            },
          }] : []),
          ...(mode === "graph" ? [
            { name: "gradient_fill", selector: { boolean: {} } },
          ] : []),
        ],
      },
    ];

    // Structure data to match expandable sections
    const data = {
      price: this._config.price || this._config.entity || "",
      title: this._config.title ?? "",
      icon: this._config.icon ?? "mdi:currency-eur",
      price_settings: {
        ...(hasCheapestWindow ? { window_hours: this._config.window_hours ?? 2 } : {}),
        ...(mode === "graph" ? { average: this._config.average } : {}),
        ...(hasCurrencySetting ? { currency: this._config.currency || "" } : {}),
      },
      display_settings: {
        view_mode: mode,
        ...(supportsSlider ? { slider: this._config.display_settings?.slider ?? false } : {}),
        ...(mode === "graph" ? {
          graph_start_from: this._config.display_settings?.graph_start_from ?? false,
          graph_hours: this._config.display_settings?.graph_hours ?? 48,
        } : {}),
      },
      navigation_settings: {
        day_switch: this._config.navigation_settings?.day_switch ?? true,
        start_view: (() => {
          const v = this._config.navigation_settings?.start_view ?? "today";
          return v === "from_now" ? "now" : v;
        })(),
        now_hours: this._config.navigation_settings?.now_hours ?? 24,
      },
      price_optimization: {
        ...(supportsCheapPhases ? { cheap_times: this._config.price_optimization?.cheap_times ?? false } : {}),
        ...(supportsCheapHighlight ? { cheapest_hour_color: this._config.price_optimization?.cheapest_hour_color ?? "" } : {}),
      },
      appearance_settings: {
        theme: this._config.appearance_settings?.theme ?? "theme",
        ...(supportsColorScheme ? { color_scheme: this._config.appearance_settings?.color_scheme ?? "default" } : {}),
        ...(mode === "graph" ? { gradient_fill: this._config.appearance_settings?.gradient_fill ?? false } : {}),
      },
    };

    return html`
        <ha-form
          .hass=${this._hass}
          .data=${data}
          .schema=${schema}
          .computeLabel=${this._computeLabel.bind(this)}
          .computeHelper=${this._computeHelper.bind(this)}
          @value-changed=${this._valueChanged}
        ></ha-form>
      `;
  }


  _computeLabel(schemaEntry) {
    const lang = this._hass?.language || "en";
    const key = schemaEntry.name;
    const text = localize(`editor_${key}_label`, lang);

    if (!text || text.startsWith("editor_")) {
      return key.charAt(0).toUpperCase() + key.slice(1);
    }
    return text;
  }

  _computeHelper(schemaEntry) {
    const lang = this._hass?.language || "en";
    const key = schemaEntry.name;
    const text = localize(`editor_${key}_desc`, lang);

    if (!text || text.startsWith("editor_")) return "";
    return text;
  }

}

customElements.define("dynamic-price-card-editor", PriceTimelineEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "dynamic-price-card",
  name: "Dynamic Price Card",
  preview: false,
  description: "Automatic dynamic electricity prices with a compact timeline and responsive views",
});