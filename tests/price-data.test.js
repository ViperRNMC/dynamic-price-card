import assert from "node:assert/strict";
import test from "node:test";
import {
  findDynamicPriceEntities,
  getAutoDetectedPriceEntity,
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
