export function toRows(data) {
  if (Array.isArray(data)) {
    return data.map((item, index) => ({
      ...asRecord(item),
      __rowKey: getRecordKey(item, index),
    }));
  }
  if (data && typeof data === "object") {
    return Object.entries(data).map(([key, value]) => ({
      ...asRecord(value),
      __rowKey: getRecordKey(value, key),
    }));
  }
  return [];
}

function asRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value
    : { value };
}

export function getRecordKey(record, fallback = "") {
  return (
    record?.payment_id ??
    record?.record_id ??
    record?.slot_id ??
    record?.id ??
    record?.vehicle_id ??
    fallback
  );
}

export function displayValue(value) {
  if (value === null || value === undefined || value === "") return "Not provided";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export function getRevenue(data) {
  const amounts = toRows(data)
    .map((row) => row.amount)
    .filter((amount) => typeof amount === "number" && Number.isFinite(amount));
  return amounts.length ? amounts.reduce((total, amount) => total + amount, 0) : null;
}

export function getApiError(error) {
  return error?.userMessage || error?.message || "The request failed.";
}
