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

export function normalizePriceData(attributes) {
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

export function findDynamicPriceEntities(states = {}) {
  return Object.keys(states ?? {})
    .filter((entityId) =>
      entityId.startsWith("sensor.") &&
      normalizePriceData(states[entityId]?.attributes).length > 0
    )
    .sort();
}

export function getAutoDetectedPriceEntity(states = {}) {
  const candidates = findDynamicPriceEntities(states);
  return candidates.length === 1 ? candidates[0] : "";
}
