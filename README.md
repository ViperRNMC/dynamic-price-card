![Dynamic Price Card banner](./assets/dynamic-price-card-banner.svg)

[![HACS](https://img.shields.io/badge/HACS-Custom%20repository-blue?style=flat&logo=homeassistantcommunitystore)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ViperRNMC&repository=dynamic-price-card&category=plugin)
[![HACS validation](https://github.com/ViperRNMC/dynamic-price-card/actions/workflows/validate.yaml/badge.svg)](https://github.com/ViperRNMC/dynamic-price-card/actions/workflows/validate.yaml)

# Dynamic Price Card

A Home Assistant Lovelace card for dynamic electricity prices. View current and upcoming prices, compare intervals, and spot the cheapest hours.

## Features

- Timeline, bar, blocks, circle, and graph views
- Hourly and quarter-hourly prices
- Today/tomorrow navigation and cheapest-window highlighting
- Direct support for Frank Energie `raw_today` and `raw_tomorrow`
- Also accepts `data` and `prices` sensor attributes

## Install

In HACS, add `ViperRNMC/dynamic-price-card` as a custom **Plugin** repository, then install the card.

## Configuration

```yaml
type: custom:dynamic-price-card
entity: sensor.sem_frank_energie_all_in
window_hours: 2
```

Use `price` instead of `entity` if preferred. The default view is `timeline`; available views are `timeline`, `bar`, `blocks`, `circle`, and `graph`.

## Supported price data

The card reads `raw_today` and `raw_tomorrow` intervals in Frank Energie format (`start`, `end`, `value`). It also accepts `data` or `prices` arrays with `start_time` and `price_per_kwh` fields.
