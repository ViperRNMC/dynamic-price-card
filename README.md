![Dynamic Price Card banner](./assets/dynamic-price-card-banner.svg)

[![HACS](https://img.shields.io/badge/HACS-Custom%20repository-blue?style=flat&logo=homeassistantcommunitystore)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ViperRNMC&repository=dynamic-price-card&category=plugin) [![Add to Home Assistant](https://my.home-assistant.io/badge?homeassistant&color=5D70C4&logo=homeassistant&style=rounded&label=Add%20to%20Home%20Assistant&logo_height=24)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ViperRNMC&repository=dynamic-price-card&category=plugin) [![HACS validation](https://github.com/ViperRNMC/dynamic-report/actions/workflows/validate.yaml/badge.svg)](https://github.com/ViperRNMC/dynamic-price-card/actions/workflows/validate.yaml)

# Dynamic Price Card

A Home Assistant Lovelace card for dynamic electricity prices. View current and upcoming prices, compare intervals, and spot the cheapest hours.

## Features

- Responsive price overview, classic timeline, bar, blocks, circle, and graph views
- Resizable Home Assistant Sections cards that compress charts and hide secondary details when space is limited
- Hourly and quarter-hourly prices
- Today/tomorrow/next-24-hours navigation and cheapest-window highlighting
- Configurable title and MDI icon shared across every view
- Blocks view keeps the current hour highlighted while the slider reports the selected time and price
- Automatic detection of compatible price sensors in the visual editor
- Direct support for Frank Energie `raw_today` and `raw_tomorrow`
- Also accepts `data` and `prices` sensor attributes

## Install

[![Add to Home Assistant](https://my.home-assistant.io/badge?homeassistant&color=5D70C4&logo=homeassistant&style=rounded&label=Add%20to%20Home%20Assistant&logo_height=24)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ViperRNMC&repository=dynamic-price-card&category=plugin)

Use the [HACS](https://github.com/hacs/integration) integration: add `ViperRNMC/dynamic-price-card` as a custom **Plugin** repository, then install the card.

## Configure in Home Assistant

1. Edit a dashboard and select **Add card**.
2. Choose **Dynamic Price Card**.
3. If one compatible price sensor is found, it is selected automatically. If multiple are found, choose one in **Price sensor**. If none are found, select a sensor manually.
4. Choose a view in **Display Settings**, customize the optional title and MDI icon (leave the title blank to hide it), and adjust other options as needed. Navigation can show today, tomorrow, or the next 24 hours.
5. Save the card.

Available views are **Price Overview**, **Classic Timeline**, **Bar**, **Blocks**, **Circle**, and **Graph**. Existing dashboards using `view: timeline` continue to work and display the Price Overview.

## Supported price data

The card reads `raw_today` and `raw_tomorrow` intervals in Frank Energie format (`start`, `end`, `value`). It also accepts `data` or `prices` arrays with `start_time` and `price_per_kwh` fields.
