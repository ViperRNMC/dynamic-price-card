import assert from "node:assert/strict";
import test from "node:test";
import {
  findDynamicPriceEntities,
  getCheapestWindow,
  getAutoDetectedPriceEntity,
  getPriceTiers,
  normalizePriceData,
} from "../price-data.js";

test("normalizes Frank Energie raw_today and raw_tomorrow intervals", () => {
  const data = normalizePriceData({
    raw_today: [
      { start: "2026-12-13T01:00:00+01:00", end: "2026-12-13T02:00:00+01:00", value: "0.31" },
    ],
    raw_tomorrow: [
      { start: "2026-12-14T00:00:00+01:00", end: "2026-12-14T01:00:00+01:00", value: 0.28 },
    ],
  });

  assert.equal(data.length, 2);
  assert.equal(data[0].price_per_kwh, 0.31);
  assert.equal(data[1].price_per_kwh, 0.28);
});

test("normalizes supported data and prices item formats", () => {
  const data = normalizePriceData({
    data: [
      { start_time: "2026-12-13T02:00:00+01:00", price_per_kwh: "0.22" },
      { from: "2026-12-13T01:00:00+01:00", till: "2026-12-13T02:00:00+01:00", price: 0.21 },
    ],
  });

  assert.deepEqual(data.map((item) => item.price_per_kwh), [0.21, 0.22]);
});

test("ignores malformed intervals", () => {
  const data = normalizePriceData({
    prices: [
      { start_time: "not-a-date", price_per_kwh: 0.2 },
      { start_time: "2026-12-13T01:00:00+01:00", price_per_kwh: "unknown" },
    ],
  });

  assert.deepEqual(data, []);
});

test("detects only sensors with usable dynamic price intervals", () => {
  const entities = findDynamicPriceEntities({
    "sensor.frank_prices": {
      attributes: {
        raw_today: [
          { start: "2026-12-13T00:00:00+01:00", end: "2026-12-13T01:00:00+01:00", value: 0.2 },
        ],
      },
    },
    "sensor.empty_prices": { attributes: { raw_today: [] } },
    "sensor.temperature": { attributes: { unit_of_measurement: "°C" } },
    "binary_sensor.prices": {
      attributes: {
        prices: [{ start_time: "2026-12-13T00:00:00+01:00", price_per_kwh: 0.2 }],
      },
    },
  });

  assert.deepEqual(entities, ["sensor.frank_prices"]);
});

test("auto-selects only a unique dynamic price sensor", () => {
  const frank = {
    attributes: {
      raw_today: [
        { start: "2026-12-13T00:00:00+01:00", end: "2026-12-13T01:00:00+01:00", value: 0.2 },
      ],
    },
  };
  const states = { "sensor.frank_prices": frank };
  assert.equal(getAutoDetectedPriceEntity(states), "sensor.frank_prices");

  states["sensor.other_prices"] = frank;
  assert.equal(getAutoDetectedPriceEntity(states), "");
});

test("classifies prices by daily quartiles", () => {
  const data = [1, 2, 3, 4].map((price, index) => ({
    start_time: `2026-12-13T0${index}:00:00+01:00`,
    price_per_kwh: price,
  }));

  assert.deepEqual(getPriceTiers(data), ["cheap", "normal", "normal", "expensive"]);
});

test("finds the cheapest complete window from now, not earlier in the day", () => {
  const hour = 60 * 60 * 1000;
  const start = Date.parse("2026-12-13T00:00:00Z");
  const prices = [0.01, 0.01, 0.3, 0.3, 0.02, 0.02, 0.5];
  const data = prices.map((price, index) => ({
    start_time: new Date(start + index * hour).toISOString(),
    end_time: new Date(start + (index + 1) * hour).toISOString(),
    price_per_kwh: price,
  }));

  const result = getCheapestWindow(data, 2, start + 2.5 * hour);

  assert.equal(result.start, start + 4 * hour);
  assert.equal(result.end, start + 6 * hour);
  assert.equal(result.average, 0.02);
});

test("finds duration-weighted windows across quarter-hour intervals", () => {
  const start = Date.parse("2026-12-13T00:00:00Z");
  const prices = [0.3, 0.3, 0.1, 0.1, 0.2, 0.2, 0.2, 0.2];
  const data = prices.map((price, index) => ({
    start_time: new Date(start + index * 15 * 60_000).toISOString(),
    end_time: new Date(start + (index + 1) * 15 * 60_000).toISOString(),
    price_per_kwh: price,
  }));

  const result = getCheapestWindow(data, 1, start);

  assert.equal(result.start, start + 30 * 60_000);
  assert.equal(result.end, start + 90 * 60_000);
  assert.equal(result.average, 0.15);
});

test("does not recommend an incomplete window across a data gap", () => {
  const start = Date.parse("2026-12-13T00:00:00Z");
  const data = [
    { start_time: new Date(start).toISOString(), end_time: new Date(start + 60 * 60_000).toISOString(), price_per_kwh: 0.1 },
    { start_time: new Date(start + 60 * 60_000).toISOString(), end_time: new Date(start + 90 * 60_000).toISOString(), price_per_kwh: 0.2 },
    { start_time: new Date(start + 2 * 60 * 60_000).toISOString(), end_time: new Date(start + 3 * 60 * 60_000).toISOString(), price_per_kwh: 0.05 },
  ];

  assert.equal(getCheapestWindow(data, 2, start), null);
});
