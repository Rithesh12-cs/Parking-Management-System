export default function StatusBadge({ value }) {
  const status = String(value ?? "not provided").toLowerCase();
  const tone =
    ["available", "completed", "paid", "success"].includes(status) ? "success" :
    ["occupied", "failed", "error"].includes(status) ? "danger" :
    ["active", "pending", "reserved"].includes(status) ? "warning" : "neutral";

  return <span className={`status-badge status-badge--${tone}`}>{value ?? "Not provided"}</span>;
}
