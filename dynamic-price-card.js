/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,e$2=t$1.ShadowRoot&&(void 0===t$1.ShadyCSS||t$1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$3=new WeakMap;let n$2 = class n{constructor(t,e,o){if(this._$cssResult$=!0,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$3.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$3.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$2("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$2(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$1.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$2,getPrototypeOf:n$1}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:!0,type:String,converter:u$1,reflect:!1,useDefault:!1,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$1(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$2(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return !1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&!0===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=!1,h){if(void 0!==t){const r=this.constructor;if(!1===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);}!1===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),!0!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),!0===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=!0;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];!0!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=!1;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=!1;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return !0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i$1=t=>t,s$1=t.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$1=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+o$1,r=`<${n}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$1+x):s+o$1+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$1),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$1)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$1),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$1,t+1));)d.push({type:7,index:l}),t+=o$1.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(!1),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,!0);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??!0;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=!1;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t.litHtmlPolyfillSupport;B?.(S,k),(t.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1);}render(){return E}}i._$litElement$=!0,i["finalized"]=!0,s.litElementHydrateSupport?.({LitElement:i});const o=s.litElementPolyfillSupport;o?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

var en = {
  no_data: "No data available for the day – are we still waiting for the prices?",
  no_upcoming_window: "No complete upcoming price window is available.",
  no_data_attributes: "Your entity has no data attributes - see the readme",
  no_data_prices: "Your entity has no prices in the correct format - see the readme",
  missing_price: "Select a price sensor in the card editor.",
  label_today_price: "Today's price",
  label_now: "Now",
  label_tomorrow_divider: "Tomorrow",
  label_time_nextDay: "Price range",
  label_average_price: "Average Price",
  label_price: "Price",
  label_day: "Day",
  label_start: "Start",
  label_end: "End",
  label_duration: "Duration",
  label_name: "Name",
  unit_cent: "Cent",
  label_tomorrow_price: "Tomorrow's price",
  label_current_price: "Current price",
  label_cheapest_window: "Cheapest {hours} hours",
  label_cheap: "Cheap",
  label_normal: "Normal",
  label_expensive: "Expensive",
  editor_theme_light: "Light",
  editor_theme_dark: "Dark",
  editor_theme_system: "System",
  editor_price_label: "Price sensor",
  editor_price_desc: "Compatible dynamic-price sensors are detected automatically; otherwise select one with hourly or quarter-hourly price data.",
  editor_title_label: "Card title",
  editor_title_desc: "Optional title shown above every card view. Leave empty to hide it.",
  editor_icon_label: "Title icon",
  editor_icon_desc: "Material Design Icon (MDI) shown next to the title.",
  editor_window_hours_label: "Cheapest window (hours)",
  editor_window_hours_desc: "Number of consecutive hours used to find the cheapest period",
  editor_average_label: "Optional: Average value",
  editor_average_desc: "Number (e.g. 0.225) indicating the average price (optional)",
  editor_theme_label: "Theme",
  editor_theme_desc: "Display mode of the card.",
  editor_start_today: "Today",
  editor_start_tomorrow: "Tomorrow",
  editor_start_from_now: "From now · 24h",
  editor_start_yesterday: "Yesterday",
  editor_start_view_label: "Start View",
  editor_start_view_desc: "The view that should be displayed by default",
  editor_view_mode_label: "View Mode",
  editor_view_overview: "Price Overview",
  editor_view_classic_timeline: "Classic Timeline",
  editor_view_bar: "Bar",
  editor_view_blocks: "Blocks",
  editor_view_circle: "Circle",
  editor_view_graph: "Graph",
  editor_slider_label: "Slider",
  editor_slider_desc: "Show a slider to navigate through time slots",
  editor_graph_hours_label: "Graph Period (Hours)",
  editor_graph_hours_desc: "How many upcoming hours should be shown in graph view",
  editor_graph_start_from_label: "Graph from Now",
  editor_graph_start_from_desc: "When enabled the graph starts from now instead of local midnight",
  editor_graph_start_now: "Now",
  editor_currency_label: "Currency",
  editor_currency_desc: "Specify a custom currency",
  editor_color_scheme_label: "Color Scheme",
  editor_color_scheme_desc: "Choose how prices are colored",
  editor_gradient_fill_label: "Gradient Fill",
  editor_gradient_fill_desc: "Show a colored gradient fill under the graph line",
  editor_day_switch_label: "Day Switch",
  editor_day_switch_desc: "Shows or hides the day switch",
  editor_cheap_times_label: "Cheap Times",
  editor_cheap_times_desc: "Display of cheap time intervals",
  editor_cheapest_hour_color_label: "Cheapest Hour Color",
  editor_cheapest_hour_color_desc: "Optional CSS color for cheap-time highlighting in graph view (e.g. #00c896)",
  editor_display_settings: "Display Settings",
  editor_price_settings: "Price Settings",
  editor_navigation_settings: "Period Settings",
  editor_price_optimization: "Price Optimization",
  editor_appearance_settings: "Appearance",
  editor_start_now: "Now",
  editor_now_hours_24: "24 hours",
  editor_now_hours_48: "48 hours",
};

var de = {
  no_data: "Keine Daten für den Tag vorhanden – warten wir noch auf die Preise?",
  no_upcoming_window: "Kein vollständiges zukünftiges Preisfenster verfügbar.",
  no_data_attributes: "Deine Entität hat kein data-Attributes - siehe readme",
  no_data_prices: "Deine Entität hat keine Preise im richtigen Format - siehe readme",
  missing_price: "Wähle einen Preissensor im Karteneditor aus.",
  label_today_price: "Heutiger Preis",
  label_time_nextDay: "Preisspanne",
  unit_cent: "Cent",
  label_tomorrow_price: "Morgiger Preis",
  label_current_price: "Aktueller Strompreis",
  label_cheapest_window: "Günstigste {hours} Stunden",
  label_cheap: "Günstig",
  label_normal: "Normal",
  label_expensive: "Teuer",
  label_average_price: "Durchschnittspreis",
  label_price: "Preis",
  label_day: "Tag",
  label_start: "Start",
  label_end: "Ende",
  label_duration: "Dauer",
  label_name: "Name",
  editor_theme_light: "Hell",
  editor_theme_dark: "Dunkel",
  editor_theme_system: "System",
  editor_price_label: "Preis-Sensor",
  editor_price_desc: "Kompatible dynamische Preissensoren werden automatisch erkannt; andernfalls einen Sensor mit Stunden- oder Viertelstundenpreisen auswählen.",
  editor_average_label: "Optional: Durchschnittswert",
  editor_average_desc: "Zahl (z.B. 0.225), die den Durchschnitts-Preis angibt (optional)",
  editor_theme_label: "Thema",
  editor_theme_desc: "Darstellungsmodus der Karte.",
  editor_start_today: "Heute",
  editor_start_tomorrow: "Morgen",
  editor_start_yesterday: "Gestern",
  editor_start_view_label: "Start-Ansicht",
  editor_start_view_desc: "Ansicht welche standardmäßig angezeigt werden soll",
  editor_view_mode_label: "Ansicht-Modus",
  editor_view_overview: "Preisübersicht",
  editor_view_classic_timeline: "Klassische Zeitleiste",
  editor_view_bar: "Balken",
  editor_view_blocks: "Blöcke",
  editor_view_circle: "Kreis",
  editor_view_graph: "Diagramm",
  editor_currency_label: "Währung",
  editor_currency_desc: "Eigene Währung angeben",
  editor_color_scheme_label: "Farbschema",
  editor_color_scheme_desc: "Wählen Sie, wie Preise eingefärbt werden",
  editor_gradient_fill_label: "Farbverlauf-Füllung",
  editor_gradient_fill_desc: "Zeigt eine farbige Verlaufsfüllung unter der Diagrammlinie",
  editor_day_switch_label: "Tag Umschalter",
  editor_day_switch_desc: "Blendet den Tag Umschalter ein oder aus",
  editor_slider_label: "Schieberegler",
  editor_slider_desc: "Zeigt einen Schieberegler zur Navigation durch Zeitfenster",
  editor_cheap_times_label: "Günstige Zeiten",
  editor_cheap_times_desc: "Anzeige günstiger Zeitintervalle",
  editor_display_settings: "Anzeigeeinstellungen",
  editor_price_settings: "Preiseinstellungen",
  editor_navigation_settings: "Zeitraumeinstellungen",
  editor_price_optimization: "Preisoptimierung",
  editor_appearance_settings: "Erscheinungsbild",
  editor_start_now: "Jetzt",
  editor_now_hours_24: "24 Stunden",
  editor_now_hours_48: "48 Stunden",
  label_now: "Jetzt",
  label_tomorrow_divider: "Morgen",
};

var es = {
  no_data: "No hay datos disponibles para el día – ¿esperamos los precios?",
  no_upcoming_window: "No hay una franja futura completa disponible.",
  no_data_attributes: "Tu entidad no tiene atributos de datos - consulta el readme",
  no_data_prices: "Tu entidad no tiene precios en el formato correcto - consulta el readme",
  missing_price: "Selecciona un sensor de precio en el editor de tarjetas.",
  label_today_price: "Precio de hoy",
  label_time_nextDay: "Rango de precios",
  label_average_price: "Precio medio",
  label_price: "Precio",
  label_day: "Día",
  label_start: "Inicio",
  label_end: "Fin",
  label_duration: "Duración",
  label_name: "Nombre",
  unit_cent: "Céntimos",
  label_tomorrow_price: "Precio de mañana",
  label_current_price: "Precio actual de la electricidad",
  label_cheapest_window: "Horas más baratas: {hours}",
  label_cheap: "Económico",
  label_normal: "Normal",
  label_expensive: "Caro",
  editor_theme_light: "Claro",
  editor_theme_dark: "Oscuro",
  editor_theme_system: "Sistema",
  editor_price_label: "Sensor de precio",
  editor_price_desc: "Los sensores de precios dinámicos compatibles se detectan automáticamente; si no hay ninguno, selecciona uno con datos horarios o de cuarto de hora.",
  editor_average_label: "Opcional: Valor promedio",
  editor_average_desc: "Número (p. ej. 0.225) que indica el precio medio (opcional)",
  editor_theme_label: "Tema",
  editor_theme_desc: "Modo de visualización de la tarjeta.",
  editor_start_today: "Hoy",
  editor_start_tomorrow: "Mañana",
  editor_start_yesterday: "Ayer",
  editor_start_view_label: "Vista inicial",
  editor_start_view_desc: "Vista que se mostrará por defecto",
  editor_view_mode_label: "Modo de vista",
  editor_view_overview: "Resumen de precios",
  editor_view_classic_timeline: "Línea de tiempo clásica",
  editor_view_bar: "Barras",
  editor_view_blocks: "Bloques",
  editor_view_circle: "Círculo",
  editor_view_graph: "Gráfico",
  editor_slider_label: "Control deslizante",
  editor_slider_desc: "Mostrar un control deslizante para navegar por las franjas horarias",
  editor_currency_label: "Moneda",
  editor_currency_desc: "Especifique una moneda personalizada",
  editor_color_scheme_label: "Esquema de colores",
  editor_color_scheme_desc: "Elija cómo se colorean los precios",
  editor_gradient_fill_label: "Relleno degradado",
  editor_gradient_fill_desc: "Mostrar un relleno degradado de color bajo la línea del gráfico",
  editor_day_switch_label: "Conmutador de día",
  editor_day_switch_desc: "Muestra u oculta el conmutador de día",
  editor_cheap_times_label: "Tiempos económicos",
  editor_cheap_times_desc: "Visualización de intervalos de tiempo económicos",
  editor_display_settings: "Configuración de visualización",
  editor_price_settings: "Ajustes de precios",
  editor_navigation_settings: "Configuración de período",
  editor_price_optimization: "Optimización de precios",
  editor_appearance_settings: "Apariencia",
  editor_start_now: "Ahora",
  editor_now_hours_24: "24 horas",
  editor_now_hours_48: "48 horas",
  label_now: "Ahora",
  label_tomorrow_divider: "Mañana",
};

var fr = {
  no_data: "Aucune donnée disponible pour la journée – attendons les prix ?",
  no_upcoming_window: "Aucune plage future complète n’est disponible.",
  no_data_attributes: "Votre entité n'a pas d'attributs de données - voir le readme",
  no_data_prices: "Votre entité n'a pas de prix au format correct - voir le readme",
  missing_price: "Sélectionnez un capteur de prix dans l’éditeur de cartes.",
  label_today_price: "Prix du jour",
  label_time_nextDay: "Plage de prix",
  label_average_price: "Prix moyen",
  label_price: "Prix",
  label_day: "Jour",
  label_start: "Début",
  label_end: "Fin",
  label_duration: "Durée",
  label_name: "Nom",
  unit_cent: "Centimes",
  label_tomorrow_price: "Prix de demain",
  label_current_price: "Prix actuel de l'électricité",
  label_cheapest_window: "Période la moins chère : {hours} h",
  label_cheap: "Bas",
  label_normal: "Normal",
  label_expensive: "Élevé",
  editor_theme_light: "Clair",
  editor_theme_dark: "Sombre",
  editor_theme_system: "Système",
  editor_price_label: "Capteur de prix",
  editor_price_desc: "Les capteurs de prix dynamiques compatibles sont détectés automatiquement ; sinon, sélectionnez un capteur avec des prix horaires ou par quart d’heure.",
  editor_average_label: "Optionnel : Valeur moyenne",
  editor_average_desc: "Nombre (p. ex. 0.225) indiquant le prix moyen (optionnel)",
  editor_theme_label: "Thème",
  editor_theme_desc: "Mode d’affichage de la carte.",
  editor_start_today: "Aujourd’hui",
  editor_start_tomorrow: "Demain",
  editor_start_yesterday: "Hier",
  editor_start_view_label: "Vue de démarrage",
  editor_start_view_desc: "Vue à afficher par défaut",
  editor_view_mode_label: "Mode d'affichage",
  editor_view_overview: "Aperçu des prix",
  editor_view_classic_timeline: "Chronologie classique",
  editor_view_bar: "Barres",
  editor_view_blocks: "Blocs",
  editor_view_circle: "Cercle",
  editor_view_graph: "Graphique",
  editor_slider_label: "Curseur",
  editor_slider_desc: "Afficher un curseur pour naviguer dans les créneaux horaires",
  editor_currency_label: "Monnaie",
  editor_currency_desc: "Indiquez une devise personnalisée",
  editor_color_scheme_label: "Schéma de couleurs",
  editor_color_scheme_desc: "Choisissez comment les prix sont colorés",
  editor_gradient_fill_label: "Remplissage en dégradé",
  editor_gradient_fill_desc: "Afficher un remplissage coloré en dégradé sous la ligne du graphique",
  editor_day_switch_label: "Commutateur de jour",
  editor_day_switch_desc: "Affiche ou masque le commutateur de jour",
  editor_cheap_times_label: "Heures avantageuses",
  editor_cheap_times_desc: "Affichage des intervalles horaires avantageux",
  editor_display_settings: "Paramètres d'affichage",
  editor_price_settings: "Paramètres de prix",
  editor_navigation_settings: "Paramètres de période",
  editor_price_optimization: "Optimisation des prix",
  editor_appearance_settings: "Apparence",
  editor_start_now: "Maintenant",
  editor_now_hours_24: "24 heures",
  editor_now_hours_48: "48 heures",
  label_now: "Maintenant",
  label_tomorrow_divider: "Demain",
};

var da = {
  no_data: "Ingen data for dagen – venter vi stadig på priserne?",
  no_upcoming_window: "Der er ikke et komplet kommende prisinterval.",
  no_data_attributes: "Din enhed har ingen data-attributter – se readme",
  no_data_prices: "Din enhed har ingen priser i det rigtige format – se readme",
  missing_price: "Vælg en prissensor i korteditoren.",
  label_today_price: "Dagens pris",
  label_time_nextDay: "Tidsinterval",
  unit_cent: "Cent",
  label_tomorrow_price: "Morgendagens pris",
  label_current_price: "Aktuel elpris",
  label_cheapest_window: "Billigste {hours} timer",
  label_cheap: "Billig",
  label_normal: "Normal",
  label_expensive: "Dyr",
  label_average_price: "Gennemsnitspris",
  label_price: "Pris",
  label_day: "Dag",
  label_start: "Start",
  label_end: "Slut",
  label_duration: "Varighed",
  label_name: "Navn",
  editor_theme_light: "Lyst",
  editor_theme_dark: "Mørkt",
  editor_theme_system: "System",
  editor_price_label: "Pris-sensor",
  editor_price_desc: "Kompatible dynamiske prissensorer registreres automatisk; ellers vælg en sensor med time- eller kvarterspriser.",
  editor_average_label: "Valgfrit: Gennemsnitsværdi",
  editor_average_desc: "Tal (f.eks. 0.225), der angiver gennemsnitsprisen (valgfrit)",
  editor_theme_label: "Tema",
  editor_theme_desc: "Visningstilstand for kortet.",
  editor_start_today: "I dag",
  editor_start_tomorrow: "I morgen",
  editor_start_yesterday: "I går",
  editor_start_view_label: "Startvisning",
  editor_start_view_desc: "Visning, der vises som standard",
  editor_view_mode_label: "Visningstilstand",
  editor_view_overview: "Prisoversigt",
  editor_view_classic_timeline: "Klassisk tidslinje",
  editor_view_bar: "Søjler",
  editor_view_blocks: "Blokke",
  editor_view_circle: "Cirkel",
  editor_view_graph: "Graf",
  editor_currency_label: "Valuta",
  editor_currency_desc: "Angiv egen valuta",
  editor_color_scheme_label: "Farveskema",
  editor_color_scheme_desc: "Vælg hvordan priser farves",
  editor_gradient_fill_label: "Gradientfyldning",
  editor_gradient_fill_desc: "Vis en farvet gradientfyldning under graflinjen",
  editor_day_switch_label: "Dagskifter",
  editor_day_switch_desc: "Viser eller skjuler dagskifteren",
  editor_slider_label: "Skyder",
  editor_slider_desc: "Vis en skyder til at navigere gennem tidsrum",
  editor_cheap_times_label: "Billige tider",
  editor_cheap_times_desc: "Visning af billige tidsintervaller",
  editor_display_settings: "Visningsindstillinger",
  editor_price_settings: "Prisindstillinger",
  editor_navigation_settings: "Periodeindstillinger",
  editor_price_optimization: "Prisoptimering",
  editor_appearance_settings: "Udseende",
  editor_start_now: "Nu",
  editor_now_hours_24: "24 timer",
  editor_now_hours_48: "48 timer",
  label_now: "Nu",
  label_tomorrow_divider: "I morgen",
};

var nl = {
  no_data: "Geen gegevens voor vandaag – wachten we nog op de prijzen?",
  no_upcoming_window: "Geen volledig toekomstig prijsvenster beschikbaar.",
  no_data_attributes: "Je entiteit heeft geen data-attributen – zie readme",
  no_data_prices: "Je entiteit heeft geen prijzen in het juiste formaat – zie readme",
  missing_price: "Selecteer een prijssensor in de kaarteditor.",
  label_today_price: "Prijs van vandaag",
  label_now: "Nu",
  label_tomorrow_divider: "Morgen",
  label_time_nextDay: "Tijdsperiode",
  unit_cent: "Cent",
  label_tomorrow_price: "Prijs van morgen",
  label_current_price: "Actuele stroomprijs",
  label_cheapest_window: "Goedkoopste {hours} uur",
  label_cheap: "Goedkoop",
  label_normal: "Normaal",
  label_expensive: "Duur",
  label_average_price: "Gemiddelde prijs",
  label_price: "Prijs",
  label_day: "Dag",
  label_start: "Start",
  label_end: "Einde",
  label_duration: "Duur",
  label_name: "Naam",
  editor_theme_light: "Licht",
  editor_theme_dark: "Donker",
  editor_theme_system: "Systeem",
  editor_price_label: "Prijs-sensor",
  editor_price_desc: "Geschikte dynamische prijssensoren worden automatisch herkend; kies anders een sensor met uur- of kwartierprijzen.",
  editor_title_label: "Kaarttitel",
  editor_title_desc: "Optionele titel boven elke kaartweergave. Laat leeg om de titel te verbergen.",
  editor_icon_label: "Titelicoon",
  editor_icon_desc: "Material Design-icoon (MDI) naast de titel.",
  editor_window_hours_label: "Goedkoopste periode (uren)",
  editor_window_hours_desc: "Aantal opeenvolgende uren om de goedkoopste periode te bepalen",
  editor_average_label: "Optioneel: Gemiddelde waarde",
  editor_average_desc: "Getal (bijv. 0.225) dat de gemiddelde prijs aangeeft (optioneel)",
  editor_theme_label: "Thema",
  editor_theme_desc: "Weergavemodus van de kaart.",
  editor_start_today: "Vandaag",
  editor_start_tomorrow: "Morgen",
  editor_start_from_now: "Vanaf nu · 24 uur",
  editor_start_yesterday: "Gisteren",
  editor_start_view_label: "Startweergave",
  editor_start_view_desc: "Weergave die standaard wordt getoond",
  editor_view_mode_label: "Weergavemodus",
  editor_view_overview: "Prijsoverzicht",
  editor_view_classic_timeline: "Klassieke tijdlijn",
  editor_view_bar: "Balk",
  editor_view_blocks: "Blokken",
  editor_view_circle: "Cirkel",
  editor_view_graph: "Grafiek",
  editor_slider_label: "Schuifregelaar",
  editor_slider_desc: "Toon een schuifregelaar om door tijdsloten te navigeren",
  editor_currency_label: "Valuta",
    editor_graph_hours_label: "Grafiekperiode (uren)",
    editor_graph_hours_desc: "Hoeveel komende uren moeten worden getoond in de grafiekweergave",
  editor_graph_start_from_label: "Grafiek vanaf nu",
  editor_graph_start_from_desc: "Wanneer ingeschakeld begint de grafiek vanaf nu in plaats van middernacht",
  editor_graph_start_now: "Nu",
  editor_graph_start_midnight: "Middernacht",
  editor_currency_desc: "Eigen valuta opgeven",
  editor_color_scheme_label: "Kleurenschema",
  editor_color_scheme_desc: "Kies hoe prijzen worden gekleurd",
  editor_gradient_fill_label: "Verloop vulling",
  editor_gradient_fill_desc: "Toon een gekleurde verloop vulling onder de grafieklijn",
  editor_day_switch_label: "Dagwisselaar",
  editor_day_switch_desc: "Toont of verbergt de dagwisselaar",
  editor_cheap_times_label: "Goedkope tijden",
  editor_cheap_times_desc: "Weergave van goedkope tijdsintervallen",
  editor_display_settings: "Weergave-instellingen",
  editor_price_settings: "Prijsinstellingen",
  editor_navigation_settings: "Periode-instellingen",
  editor_price_optimization: "Prijsoptimalisatie",
  editor_appearance_settings: "Uiterlijk",
  editor_start_now: "Nu",
  editor_now_hours_24: "24 uur",
  editor_now_hours_48: "48 uur",
  editor_cheapest_hour_color_label: "Goedkoop-uur kleur",
  editor_cheapest_hour_color_desc: "Optionele CSS-kleur voor de goedkoop-uur markering in de grafiekweergave (bijv. #00c896)",
};

var no = {
  no_data: "Ingen data for dagen – venter vi fortsatt på prisene?",
  no_upcoming_window: "Ingen komplett kommende prisperiode er tilgjengelig.",
  no_data_attributes: "Enheten din har ingen data-attributter – se readme",
  no_data_prices: "Enheten din har ingen priser i riktig format – se readme",
  missing_price: "Velg en prissensor i kortredigereren.",
  label_today_price: "Dagens pris",
  label_time_nextDay: "Tidsintervall",
  unit_cent: "Cent",
  label_tomorrow_price: "Morgendagens pris",
  label_current_price: "Gjeldende strømpris",
  label_cheapest_window: "Billigste {hours} timer",
  label_cheap: "Billig",
  label_normal: "Normal",
  label_expensive: "Dyr",
  label_average_price: "Gjennomsnittspris",
  label_price: "Pris",
  label_day: "Dag",
  label_start: "Start",
  label_end: "Slutt",
  label_duration: "Varighet",
  label_name: "Navn",
  editor_theme_light: "Lyst",
  editor_theme_dark: "Mørkt",
  editor_theme_system: "System",
  editor_price_label: "Pris-sensor",
  editor_price_desc: "Kompatible dynamiske prissensorer oppdages automatisk; ellers velg en sensor med time- eller kvarterspriser.",
  editor_average_label: "Valgfritt: Gjennomsnittsverdi",
  editor_average_desc: "Tall (f.eks. 0.225) som viser gjennomsnittsprisen (valgfritt)",
  editor_theme_label: "Tema",
  editor_theme_desc: "Visningsmodus for kortet.",
  editor_start_today: "I dag",
  editor_start_tomorrow: "I morgen",
  editor_start_yesterday: "I går",
  editor_start_view_label: "Startvisning",
  editor_start_view_desc: "Visningen som vises som standard",
  editor_view_mode_label: "Visningsmodus",
  editor_view_overview: "Prisoversikt",
  editor_view_classic_timeline: "Klassisk tidslinje",
  editor_view_bar: "Stolper",
  editor_view_blocks: "Blokker",
  editor_view_circle: "Sirkel",
  editor_view_graph: "Graf",
  editor_currency_label: "Valuta",
  editor_currency_desc: "Angi egen valuta",
  editor_color_scheme_label: "Fargeskjema",
  editor_color_scheme_desc: "Velg hvordan priser farges",
  editor_gradient_fill_label: "Gradientfylling",
  editor_gradient_fill_desc: "Vis en farget gradientfylling under graflinjen",
  editor_day_switch_label: "Dagveksler",
  editor_day_switch_desc: "Viser eller skjuler dagveksleren",
  editor_slider_label: "Glidebryter",
  editor_slider_desc: "Vis en glidebryter for å navigere gjennom tidsrom",
  editor_cheap_times_label: "Billige tider",
  editor_cheap_times_desc: "Visning av billige tidsintervaller",
  editor_display_settings: "Visningsinnstillinger",
  editor_price_settings: "Prisinnstillinger",
  editor_navigation_settings: "Periodeinnstillinger",
  editor_price_optimization: "Prisoptimalisering",
  editor_appearance_settings: "Utseende",
  editor_start_now: "Nå",
  editor_now_hours_24: "24 timer",
  editor_now_hours_48: "48 timer",
  label_now: "Nå",
  label_tomorrow_divider: "I morgen",
};

var sv = {
  no_data: "Inga data för dagen – vi väntar fortfarande på priserna?",
  no_upcoming_window: "Det finns inget komplett kommande prisintervall.",
  no_data_attributes: "Din entitet har inga data-attribut – se readme",
  no_data_prices: "Din entitet har inga priser i rätt format – se readme",
  missing_price: "Välj en prissensor i kortredigeraren.",
  label_today_price: "Dagens pris",
  label_time_nextDay: "Tidsintervall",
  unit_cent: "Cent",
  label_tomorrow_price: "Morgondagens pris",
  label_current_price: "Aktuellt elpris",
  label_cheapest_window: "Billigaste {hours} timmar",
  label_cheap: "Billigt",
  label_normal: "Normalt",
  label_expensive: "Dyrt",
  label_average_price: "Genomsnittspris",
  label_price: "Pris",
  label_day: "Dag",
  label_start: "Start",
  label_end: "Slut",
  label_duration: "Varaktighet",
  label_name: "Namn",
  editor_theme_light: "Ljus",
  editor_theme_dark: "Mörk",
  editor_theme_system: "System",
  editor_price_label: "Pris-sensor",
  editor_price_desc: "Kompatibla dynamiska prissensorer identifieras automatiskt; välj annars en sensor med tim- eller kvartpriser.",
  editor_average_label: "Valfritt: Genomsnittsvärde",
  editor_average_desc: "Tal (t.ex. 0.225) som anger genomsnittspriset (valfritt)",
  editor_theme_label: "Tema",
  editor_theme_desc: "Visningsläge för kortet.",
  editor_start_today: "Idag",
  editor_start_tomorrow: "Imorgon",
  editor_start_yesterday: "Igår",
  editor_start_view_label: "Startvy",
  editor_start_view_desc: "Vy som visas som standard",
  editor_view_mode_label: "Visningsläge",
  editor_view_overview: "Prisöversikt",
  editor_view_classic_timeline: "Klassisk tidslinje",
  editor_view_bar: "Staplar",
  editor_view_blocks: "Block",
  editor_view_circle: "Cirkel",
  editor_view_graph: "Diagram",
  editor_currency_label: "Valuta",
  editor_currency_desc: "Ange egen valuta",
  editor_color_scheme_label: "Färgschema",
  editor_color_scheme_desc: "Välj hur priser färgläggs",
  editor_gradient_fill_label: "Gradientfyllning",
  editor_gradient_fill_desc: "Visa en färgad gradientfyllning under graflinjen",
  editor_day_switch_label: "Dagsväxlare",
  editor_day_switch_desc: "Visar eller döljer dagsväxlaren",
  editor_slider_label: "Skjutreglage",
  editor_slider_desc: "Visa ett skjutreglage för att navigera genom tidsperioder",
  editor_cheap_times_label: "Billiga tider",
  editor_cheap_times_desc: "Visning av billiga tidsintervaller",
  editor_display_settings: "Visningsinställningar",
  editor_price_settings: "Prisinställningar",
  editor_navigation_settings: "Periodinställningar",
  editor_price_optimization: "Prisoptimering",
  editor_appearance_settings: "Utseende",
  editor_start_now: "Nu",
  editor_now_hours_24: "24 timmar",
  editor_now_hours_48: "48 timmar",
  label_now: "Nu",
  label_tomorrow_divider: "Imorgon",
};

function getRawPriceData(attributes) {
  const source = attributes ?? {};
  if (Array.isArray(source.data)) return source.data;
  if (Array.isArray(source.prices)) return source.prices;

  return [
    ...(Array.isArray(source.raw_today) ? source.raw_today : []),
    ...(Array.isArray(source.raw_tomorrow) ? source.raw_tomorrow : []),
  ];
}

function normalizePriceItem(item) {
  if (item?.start && item?.end && item.value !== undefined) {
    return {
      start_time: item.start,
      end_time: item.end,
      price_per_kwh: Number(item.value),
    };
  }

  if (item?.from && item?.till && item.price !== undefined) {
    return {
      start_time: item.from,
      end_time: item.till,
      price_per_kwh: Number(item.price),
    };
  }

  return item;
}

function normalizePriceData(attributes) {
  return getRawPriceData(attributes)
    .map(normalizePriceItem)
    .filter((item) =>
      item &&
      Number.isFinite(new Date(item.start_time).getTime()) &&
      Number.isFinite(Number(item.price_per_kwh))
    )
    .map((item) => ({
      ...item,
      price_per_kwh: Number(item.price_per_kwh),
    }))
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time));
}

function findDynamicPriceEntities(states = {}) {
  return Object.keys(states ?? {})
    .filter((entityId) =>
      entityId.startsWith("sensor.") &&
      normalizePriceData(states[entityId]?.attributes).length > 0
    )
    .sort();
}

function getAutoDetectedPriceEntity(states = {}) {
  const candidates = findDynamicPriceEntities(states);
  return candidates.length === 1 ? candidates[0] : "";
}

function getPriceTiers(data) {
  const tiers = Array(data.length).fill("normal");
  const byDay = new Map();

  data.forEach((item, index) => {
    const date = new Date(item.start_time);
    const day = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    const entries = byDay.get(day) ?? [];
    entries.push({ index, price: Number(item.price_per_kwh) });
    byDay.set(day, entries);
  });

  for (const entries of byDay.values()) {
    const prices = entries.map((entry) => entry.price).sort((a, b) => a - b);
    if (prices.length < 2 || prices[0] === prices.at(-1)) continue;

    const lower = prices[Math.floor((prices.length - 1) * 0.25)];
    const upper = prices[Math.ceil((prices.length - 1) * 0.75)];

    for (const { index, price } of entries) {
      tiers[index] = price <= lower ? "cheap" : price >= upper ? "expensive" : "normal";
    }
  }

  return tiers;
}

function getCheapestWindow(data, durationHours = 2, notBefore = 0) {
  const duration = Number(durationHours) * 60 * 60 * 1000;
  if (!Number.isFinite(duration) || duration <= 0) return null;

  const intervals = data
    .map((item) => ({
      start: new Date(item.start_time).getTime(),
      end: new Date(item.end_time ?? "").getTime(),
      price: Number(item.price_per_kwh),
    }))
    .filter((item) => Number.isFinite(item.start) && Number.isFinite(item.price))
    .sort((a, b) => a.start - b.start);

  for (let index = 0; index < intervals.length; index++) {
    const interval = intervals[index];
    const nextStart = intervals[index + 1]?.start;
    const fallbackEnd = Number.isFinite(nextStart) && nextStart > interval.start
      ? nextStart
      : interval.start + 60 * 60 * 1000;
    interval.end = Number.isFinite(interval.end) && interval.end > interval.start
      ? interval.end
      : fallbackEnd;
  }

  let cheapest = null;
  const threshold = Number.isFinite(notBefore) ? notBefore : 0;

  for (let startIndex = 0; startIndex < intervals.length; startIndex++) {
    const start = Math.max(intervals[startIndex].start, threshold);
    if (start >= intervals[startIndex].end) continue;

    const targetEnd = start + duration;
    let coveredUntil = start;
    let totalPrice = 0;

    for (let index = startIndex; index < intervals.length; index++) {
      const interval = intervals[index];
      if (interval.start > coveredUntil + 1000) break;

      const overlapStart = Math.max(interval.start, coveredUntil);
      const overlapEnd = Math.min(interval.end, targetEnd);
      if (overlapEnd > overlapStart) {
        totalPrice += interval.price * (overlapEnd - overlapStart);
        coveredUntil = overlapEnd;
      }

      if (coveredUntil >= targetEnd) {
        const average = totalPrice / duration;
        if (!cheapest || average < cheapest.average) {
          cheapest = { start, end: targetEnd, average };
        }
        break;
      }
    }
  }

  return cheapest;
}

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

class PriceTimelineCard extends i {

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
    return i$3`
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

      const cx = xFor(new Date(data[currentIndex].start_time));
      const cy = yFor(data[currentIndex].price_per_kwh * 100);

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
    return b`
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
    return b`<div>${localize("no_data_prices", lang)}</div>`;
  }


  // --------------------
  //NO ATTRIBUTE
  //---------------------   
  _renderNoAttributes(lang) {
    return b`<div>${localize("no_data_attributes", lang)}</div>`;
  }

  // --------------------
  //TOGGLER
  //---------------------   
  _renderToggler(lang) {
    return b`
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
    return b`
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
    if (!accessibleLabel) return b``;

    return b`
      <div class="cheap-times-summary ${hideCurrentPrice ? 'no-current' : ''}" role="note" aria-label="${accessibleLabel}" title="${accessibleLabel}">
        ${!hideCurrentPrice ? b`<span class="current-price-summary" aria-live="polite">${selectedLabel}</span>` : ''}
        ${ranges.length ? b`
          <span class="cheap-times-icon">🍃</span>
          <strong class="cheap-times-label">${localize("label_cheap", this._lang)}</strong>
          <div class="cheap-times-ranges">
            ${ranges.map((range) => b`<span class="cheap-time-chip">${range}</span>`)}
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

    let parts = b``;
    if (this._dayOffset === 2) {
      const now = Date.now();
      if (now > first && now < last) {
        const pct = Math.max(0, Math.min(100, ((now - first) / total) * 100));
        parts = b`${parts}<div class="now-marker" style="left:${pct}%"><span>${localize("label_now", lang)}</span></div>`;
      }
    }
    if (boundaryTime != null) {
      const pct = Math.max(0, Math.min(100, ((boundaryTime - first) / total) * 100));
      parts = b`${parts}<div class="day-divider" style="left:${pct}%"><span>${localize("label_tomorrow_divider", lang)}</span></div>`;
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

    return b`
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
          ${cheapest ? b`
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
          return b`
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
        ${this._renderScaleLabels(data).map((label) => b`<span>${label}</span>`)}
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

    return b`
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
            return b`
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
          ${this._renderScaleLabels(data).map((label) => b`<span>${label}</span>`)}
        </div>
        ${cheapest ? b`
          <div class="classic-cheapest">
            🍃 ${localize("label_cheapest_window", lang).replace("{hours}", windowHours)}:
            ${cheapestRange} · ${unitSymbol} ${formatPrice(cheapest.average)} ${unit}
          </div>
        ` : b`<div class="classic-cheapest">🍃 ${cheapestRange}</div>`}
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

    return b`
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

    return b`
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
            
            return b`
              <div 
                class="bar ${isCurrent ? 'current' : ''}" 
                style="height: ${height}%; background-color: ${color};"
                @mouseenter=${(e) => this._showTooltip(e, timeStr, priceStr, this._getCurrency(lang))}
                @mousemove=${(e) => this._moveTooltip(e)}
              ></div>
            `;
          })}
          ${cheapFlags.map(interval => b`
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
            return b`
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
    
    return b`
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
              
              return b`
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
            return b`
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
    return b`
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
    if (!configuredTitle && !icon) return b``;

    return b`
      <div class="dynamic-heading">
        <div class="dynamic-title">
          ${icon ? b`<ha-icon icon="${icon}"></ha-icon>` : ""}
          ${configuredTitle ? b`<span class="title-text">${configuredTitle}</span>` : ""}
        </div>
      </div>
    `;
  }

  // ---------------------
  // RENDER
  // ---------------------
  render() {
    if (!this._hass) return b``;
    const lang = this._lang;

    if (!this.config?.price) {
      return b`<ha-card><div style="padding: 16px">${localize("missing_price", lang)}</div></ha-card>`;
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
      return b`<ha-card>${this._renderNoAttributes(lang)}</ha-card>`;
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
      return b`<ha-card>${this._renderNoData(lang)}</ha-card>`;
    }
    // no price per kwh attribute or wrong format
    if (!this._hasPriceData(data)) {
      return b`<ha-card>${this._renderNoPrices(lang)}</ha-card>`;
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
    }else {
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

    return b`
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
class PriceTimelineEditor extends i {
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
    if (!this._config) return b``;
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

    return b`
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
