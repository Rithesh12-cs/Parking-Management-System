import { AlertCircle, RefreshCw } from "lucide-react";

export function PageError({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="api-error" role="alert">
      <AlertCircle size={19} />
      <div><strong>Couldn’t load data</strong><span>{message}</span></div>
      {onRetry && <button className="button button--subtle button--small" onClick={onRetry}><RefreshCw size={15} /> Retry</button>}
    </div>
  );
}

export function PageToolbar({ children }) {
  return <div className="page-toolbar">{children}</div>;
}

export function SearchInput({ value, onChange, placeholder = "Search records…" }) {
  return (
    <label className="search-field">
      <span className="sr-only">Search</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  );
}

export function Field({ label, children, hint }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function FormActions({ onCancel, submitting, label = "Save changes" }) {
  return (
    <div className="form-actions">
      <button type="button" className="button button--secondary" onClick={onCancel}>Cancel</button>
      <button type="submit" className="button button--primary" disabled={submitting}>
        {submitting ? "Saving…" : label}
      </button>
    </div>
  );
}

export function IntegrationNotice({ children }) {
  return <div className="integration-notice"><AlertCircle size={18} /><div>{children}</div></div>;
}
