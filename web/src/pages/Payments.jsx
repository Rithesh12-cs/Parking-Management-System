import { useMemo, useState } from "react";
import { CircleDollarSign, Eye } from "lucide-react";
import DataTable from "../components/DataTable.jsx";
import Modal from "../components/Modal.jsx";
import { PageError, PageToolbar, SearchInput } from "../components/PageElements.jsx";
import useApiResource from "../hooks/useApiResource.js";
import { getPayment, getPayments } from "../services/paymentService.js";
import { displayValue, getApiError, getRevenue, toRows } from "../utils/data.js";

export default function Payments({ notify }) {
  const { data, loading, error, refresh } = useApiResource(getPayments);
  const [query, setQuery] = useState("");
  const [details, setDetails] = useState(null);
  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return toRows(data).filter((payment) => {
      const id = payment.payment_id ?? payment.id;
      return !search || String(id ?? "").toLowerCase().includes(search);
    });
  }, [data, query]);
  const revenue = data === null ? null : getRevenue(data);

  async function showDetails(payment) {
    const id = payment.payment_id ?? payment.id;
    if (id === undefined || id === null) {
      notify("error", "The payment response does not provide an ID for the detail endpoint.");
      return;
    }
    try {
      setDetails({ id, value: await getPayment(id) });
    } catch (requestError) {
      notify("error", getApiError(requestError));
    }
  }

  const columns = [
    { key: "payment_id", label: "Payment ID", render: (row) => <strong className="table-primary">{displayValue(row.payment_id ?? row.id)}</strong> },
    { key: "record_id", label: "Parking record ID", render: (row) => displayValue(row.record_id) },
    { key: "amount", label: "Amount", render: (row) => typeof row.amount === "number" ? row.amount.toLocaleString() : "Not provided" },
    { key: "payment_status", label: "Payment status", render: (row) => displayValue(row.payment_status) },
    { key: "payment_date", label: "Date", render: (row) => displayValue(row.payment_date) },
    {
      key: "actions",
      label: "Details",
      render: (row) => (
        <button
          className="button button--subtle button--small"
          onClick={() => showDetails(row)}
          disabled={row.payment_id === undefined && row.id === undefined}
        >
          <Eye size={15} /> View
        </button>
      ),
    },
  ];

  return (
    <div className="content-page">
      <PageToolbar>
        <div className="toolbar-info"><strong>{data === null ? "—" : toRows(data).length}</strong><span>payment records</span></div>
        <div className="toolbar-actions">
          <SearchInput value={query} onChange={setQuery} placeholder="Search payment ID…" />
          <div className="revenue-pill"><CircleDollarSign size={17} /><span>Total collected</span><strong>{revenue === null ? "Not provided" : revenue.toLocaleString()}</strong></div>
        </div>
      </PageToolbar>
      <PageError message={error} onRetry={refresh} />
      <section className="panel data-panel">
        <div className="panel-heading">
          <div className="section-title-icon"><span className="quick-link-icon quick-link-icon--violet"><CircleDollarSign size={18} /></span><div><h3>Payment history</h3><p>Payments are derived from completed parking records</p></div></div>
          <span className="table-count">{rows.length} shown</span>
        </div>
        <DataTable columns={columns} rows={rows} loading={loading} emptyMessage={query ? "No payment IDs match this search." : "No completed parking records have payment data."} />
        <p className="muted-caption">The backend stores no separate payment status; that field is shown as “Not provided.”</p>
      </section>

      {details && (
        <Modal title={`Payment ${details.id}`} description="Response returned by GET /payments/{id}." onClose={() => setDetails(null)} size="wide">
          <pre className="json-response">{JSON.stringify(details.value, null, 2)}</pre>
        </Modal>
      )}
    </div>
  );
}
