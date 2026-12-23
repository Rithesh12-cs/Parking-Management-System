import { useMemo, useState } from "react";
import { ArrowDownToLine, ClipboardList, Eye, LogOut } from "lucide-react";
import DataTable from "../components/DataTable.jsx";
import Modal from "../components/Modal.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { IntegrationNotice, PageError, PageToolbar, SearchInput } from "../components/PageElements.jsx";
import useApiResource from "../hooks/useApiResource.js";
import { getActiveParking, getParkingRecord, getParkingRecords } from "../services/parkingService.js";
import { displayValue, getApiError, getRecordKey, toRows } from "../utils/data.js";

function formatTime(value) {
  if (!value) return "Not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

export default function Parking({ notify }) {
  const records = useApiResource(getParkingRecords);
  const activeRecords = useApiResource(getActiveParking);
  const [query, setQuery] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);
  const [details, setDetails] = useState(null);
  const [entryOpen, setEntryOpen] = useState(false);

  const source = activeOnly && activeRecords.data !== null ? activeRecords.data : records.data;
  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return toRows(source).filter((record) =>
      (!activeOnly || String(record.status ?? "").toLowerCase() === "active") &&
      (!search ||
        String(record.record_id ?? record.__rowKey).toLowerCase().includes(search) ||
        String(record.vehicle_id ?? "").toLowerCase().includes(search)),
    );
  }, [source, query, activeOnly]);

  async function showDetails(record) {
    const id = getRecordKey(record);
    try {
      const result = await getParkingRecord(id);
      setDetails({ id, value: result });
    } catch (requestError) {
      notify("error", getApiError(requestError));
    }
  }

  const columns = [
    { key: "record_id", label: "Record ID", render: (row) => <strong className="table-primary">{displayValue(row.record_id ?? row.__rowKey)}</strong> },
    { key: "vehicle_id", label: "Vehicle ID", render: (row) => displayValue(row.vehicle_id) },
    { key: "slot_id", label: "Slot ID", render: (row) => <span className="registration-chip">{displayValue(row.slot_id)}</span> },
    { key: "entry_time", label: "Entry time", render: (row) => formatTime(row.entry_time) },
    { key: "exit_time", label: "Exit time", render: (row) => formatTime(row.exit_time) },
    { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="table-actions">
          <button className="icon-button action-view" onClick={() => showDetails(row)} aria-label="View parking record"><Eye size={16} /></button>
          {String(row.status).toLowerCase() === "active" && (
            <button className="icon-button action-exit" disabled aria-label="Vehicle exit unavailable" title="The backend does not expose a vehicle-exit route">
              <LogOut size={16} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="content-page">
      <PageToolbar>
        <div className="toolbar-info"><strong>{records.data === null ? "—" : toRows(records.data).length}</strong><span>parking records</span></div>
        <div className="toolbar-actions">
          <SearchInput value={query} onChange={setQuery} placeholder="Search record or vehicle ID…" />
          <button className={`button ${activeOnly ? "button--primary" : "button--secondary"}`} onClick={() => setActiveOnly(!activeOnly)}>
            <ArrowDownToLine size={16} /> {activeOnly ? "Showing active" : "Active only"}
          </button>
          <button className="button button--primary" onClick={() => setEntryOpen(true)}><ClipboardList size={17} /> Vehicle entry</button>
        </div>
      </PageToolbar>
      <PageError message={records.error} onRetry={records.refresh} />
      {activeOnly && activeRecords.error && <PageError message={activeRecords.error} onRetry={activeRecords.refresh} />}
      <section className="panel data-panel">
        <div className="panel-heading">
          <div className="section-title-icon"><span className="quick-link-icon quick-link-icon--orange"><ClipboardList size={18} /></span><div><h3>{activeOnly ? "Active parking" : "Parking history"}</h3><p>Entry and exit information returned by the API</p></div></div>
          <span className="table-count">{rows.length} shown</span>
        </div>
        <DataTable columns={columns} rows={rows} loading={records.loading || (activeOnly && activeRecords.loading)} emptyMessage="No parking records match this search." />
      </section>

      {entryOpen && (
        <Modal title="Vehicle entry" description="This operation is not available in the checked-in backend." onClose={() => setEntryOpen(false)}>
          <IntegrationNotice>
          <strong>Vehicle entry is not implemented</strong>
          <p>The backend currently has no <code>POST /parking/entry</code> route. No request is sent. Vehicle exit is also unavailable until the backend exposes an exit route.</p>
            <button className="button button--secondary" onClick={() => setEntryOpen(false)}>Close</button>
          </IntegrationNotice>
        </Modal>
      )}

      {details && (
        <Modal title={`Parking record ${details.id}`} description="Response returned by GET /parking/{id}." onClose={() => setDetails(null)} size="wide">
          <pre className="json-response">{JSON.stringify(details.value, null, 2)}</pre>
        </Modal>
      )}
    </div>
  );
}
