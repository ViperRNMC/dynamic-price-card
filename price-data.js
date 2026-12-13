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

export function getPriceTiers(data) {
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

export function getCheapestWindow(data, durationHours = 2, notBefore = 0) {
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
