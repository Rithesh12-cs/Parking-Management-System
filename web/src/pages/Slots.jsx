import { useMemo, useState } from "react";
import { ParkingSquare, Pencil, Plus, Trash2 } from "lucide-react";
import DataTable from "../components/DataTable.jsx";
import Modal from "../components/Modal.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { Field, FormActions, PageError, PageToolbar, SearchInput } from "../components/PageElements.jsx";
import useApiResource from "../hooks/useApiResource.js";
import { getAvailableSlots, getSlots, createSlot, updateSlot, deleteSlot } from "../services/slotService.js";
import { displayValue, getApiError, getRecordKey, toRows } from "../utils/data.js";

const emptyForm = { slot_id: "", slot_type: "Car", status: "Available" };

export default function Slots({ notify }) {
  const slots = useApiResource(getSlots);
  const availableSlots = useApiResource(getAvailableSlots);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dialog, setDialog] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const allRows = toRows(slots.data);
  const types = [...new Set(allRows.map((slot) => slot.slot_type).filter(Boolean))];
  const sourceRows = statusFilter === "available" && availableSlots.data !== null
    ? toRows(availableSlots.data)
    : allRows;
  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return sourceRows.filter((slot) => {
      const currentStatus = String(slot.status ?? "").toLowerCase();
      const statusMatches = statusFilter === "all" || statusFilter === "available"
        ? statusFilter === "all" || currentStatus === "available"
        : currentStatus === statusFilter;
      const typeMatches = typeFilter === "all" || slot.slot_type === typeFilter;
      const searchMatches = !search ||
        String(slot.slot_id ?? slot.__rowKey).toLowerCase().includes(search) ||
        String(slot.slot_type ?? "").toLowerCase().includes(search);
      return statusMatches && typeMatches && searchMatches;
    });
  }, [sourceRows, query, statusFilter, typeFilter]);

  function openForm(slot = null) {
    setDialog({
      slot,
      values: slot
        ? {
            slot_id: slot.slot_id ?? slot.__rowKey ?? "",
            slot_type: slot.slot_type ?? "Car",
            status: String(slot.status ?? "Available").toLowerCase(),
          }
        : { ...emptyForm },
    });
  }

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    const { slot, values } = dialog;
    const payload = {
      slot_type: values.slot_type,
      status: values.status[0].toUpperCase() + values.status.slice(1),
    };
    try {
      if (slot) {
        await updateSlot(getRecordKey(slot), payload);
        notify("success", "Parking slot updated.");
      } else {
        await createSlot({ slot_id: values.slot_id.trim(), ...payload });
        notify("success", "Parking slot added.");
      }
      setDialog(null);
      await Promise.all([slots.refresh(), availableSlots.refresh()]);
    } catch (requestError) {
      notify("error", getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  async function remove(slot) {
    const id = getRecordKey(slot);
    if (!window.confirm(`Delete parking slot ${id}? This cannot be undone.`)) return;
    try {
      await deleteSlot(id);
      notify("success", "Parking slot deleted.");
      await Promise.all([slots.refresh(), availableSlots.refresh()]);
    } catch (requestError) {
      notify("error", getApiError(requestError));
    }
  }

  const columns = [
    { key: "slot_id", label: "Slot ID", render: (row) => <strong className="table-primary">{displayValue(row.slot_id ?? row.__rowKey)}</strong> },
    { key: "slot_type", label: "Vehicle type", render: (row) => displayValue(row.slot_type) },
    { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="table-actions">
          <button className="icon-button action-edit" onClick={() => openForm(row)} aria-label="Edit slot"><Pencil size={16} /></button>
          <button className="icon-button action-delete" onClick={() => remove(row)} aria-label="Delete slot"><Trash2 size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="content-page">
      <PageToolbar>
        <div className="toolbar-info"><strong>{slots.data === null ? "—" : allRows.length}</strong><span>total parking slots</span></div>
        <div className="toolbar-actions">
          <SearchInput value={query} onChange={setQuery} placeholder="Search slot ID or type…" />
          <button className="button button--primary" onClick={() => openForm()}><Plus size={17} /> Add slot</button>
        </div>
      </PageToolbar>
      <div className="filter-toolbar">
        <span>Filter by</span>
        <select aria-label="Filter by availability" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="all">All statuses</option>
          <option value="available">Available</option>
          <option value="occupied">Occupied</option>
          <option value="reserved">Reserved</option>
        </select>
        <select aria-label="Filter by vehicle type" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
          <option value="all">All vehicle types</option>
          {types.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        {statusFilter === "available" && availableSlots.error && <span className="inline-warning">Available-slots request: {availableSlots.error}</span>}
      </div>
      <PageError message={slots.error} onRetry={slots.refresh} />
      <section className="panel data-panel">
        <div className="panel-heading">
          <div className="section-title-icon"><span className="quick-link-icon quick-link-icon--green"><ParkingSquare size={18} /></span><div><h3>Parking inventory</h3><p>Current status and type per slot</p></div></div>
          <span className="table-count">{rows.length} shown</span>
        </div>
        <DataTable columns={columns} rows={rows} loading={slots.loading} emptyMessage="No slots match the selected filters." />
      </section>

      {dialog && (
        <Modal title={dialog.slot ? "Edit parking slot" : "Add a parking slot"} description="Use values accepted by the FastAPI slot model." onClose={() => setDialog(null)}>
          <form onSubmit={submit} className="form-grid">
            {!dialog.slot && (
              <Field label="Slot ID">
                <input type="text" required minLength={3} maxLength={6} value={dialog.values.slot_id} onChange={(event) => setDialog({ ...dialog, values: { ...dialog.values, slot_id: event.target.value } })} />
              </Field>
            )}
            <Field label="Vehicle type">
              <select value={dialog.values.slot_type} onChange={(event) => setDialog({ ...dialog, values: { ...dialog.values, slot_type: event.target.value } })}>
                <option value="Bike">Bike</option>
                <option value="Car">Car</option>
                {dialog.values.slot_type === "SUV" && <option value="SUV">SUV (existing API value)</option>}
              </select>
            </Field>
            <Field label="Status">
              <select value={dialog.values.status} onChange={(event) => setDialog({ ...dialog, values: { ...dialog.values, status: event.target.value } })}>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="reserved">Reserved</option>
              </select>
            </Field>
            <FormActions onCancel={() => setDialog(null)} submitting={submitting} label={dialog.slot ? "Save slot" : "Add slot"} />
          </form>
        </Modal>
      )}
    </div>
  );
}
