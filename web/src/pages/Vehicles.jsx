import { useMemo, useState } from "react";
import { CarFront, Pencil, Plus, Trash2 } from "lucide-react";
import DataTable from "../components/DataTable.jsx";
import Modal from "../components/Modal.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { Field, FormActions, PageError, PageToolbar, SearchInput } from "../components/PageElements.jsx";
import useApiResource from "../hooks/useApiResource.js";
import { createVehicle, deleteVehicle, getVehicles, updateVehicle } from "../services/vehicleService.js";
import { displayValue, getApiError, getRecordKey, toRows } from "../utils/data.js";

const emptyForm = { id: "", user_id: "", vehicle_number: "", vehicle_type: "Car" };

export default function Vehicles({ notify }) {
  const { data, loading, error, refresh } = useApiResource(getVehicles);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return toRows(data).filter((vehicle) =>
      !search ||
      String(vehicle.id ?? vehicle.__rowKey).toLowerCase().includes(search) ||
      String(vehicle.vehicle_number ?? "").toLowerCase().includes(search),
    );
  }, [data, query]);

  function openForm(vehicle = null) {
    setDialog({
      vehicle,
      values: vehicle
        ? {
            id: vehicle.id ?? vehicle.__rowKey ?? "",
            user_id: vehicle.user_id ?? "",
            vehicle_number: vehicle.vehicle_number ?? "",
            vehicle_type: vehicle.vehicle_type ?? "Car",
          }
        : { ...emptyForm },
    });
  }

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    const { vehicle, values } = dialog;
    const payload = {
      user_id: Number(values.user_id),
      vehicle_number: values.vehicle_number.trim(),
      vehicle_type: values.vehicle_type,
    };
    try {
      if (vehicle) {
        await updateVehicle(getRecordKey(vehicle), payload);
        notify("success", "Vehicle updated.");
      } else {
        await createVehicle({ id: Number(values.id), ...payload });
        notify("success", "Vehicle added.");
      }
      setDialog(null);
      await refresh();
    } catch (requestError) {
      notify("error", getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  async function remove(vehicle) {
    const id = getRecordKey(vehicle);
    if (!window.confirm(`Delete vehicle ${id}? This cannot be undone.`)) return;
    try {
      await deleteVehicle(id);
      notify("success", "Vehicle deleted.");
      await refresh();
    } catch (requestError) {
      notify("error", getApiError(requestError));
    }
  }

  const columns = [
    { key: "id", label: "Vehicle ID", render: (row) => <strong className="table-primary">{displayValue(row.id ?? row.__rowKey)}</strong> },
    { key: "vehicle_number", label: "Registration number", render: (row) => <span className="registration-chip">{displayValue(row.vehicle_number)}</span> },
    { key: "vehicle_type", label: "Vehicle type", render: (row) => displayValue(row.vehicle_type) },
    { key: "user_id", label: "Owner ID", render: (row) => displayValue(row.user_id) },
    { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="table-actions">
          <button className="icon-button action-edit" onClick={() => openForm(row)} aria-label="Edit vehicle"><Pencil size={16} /></button>
          <button className="icon-button action-delete" onClick={() => remove(row)} aria-label="Delete vehicle"><Trash2 size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="content-page">
      <PageToolbar>
        <div className="toolbar-info"><strong>{data === null ? "—" : toRows(data).length}</strong><span>vehicles registered</span></div>
        <div className="toolbar-actions">
          <SearchInput value={query} onChange={setQuery} placeholder="Search ID or registration…" />
          <button className="button button--primary" onClick={() => openForm()}><Plus size={17} /> Add vehicle</button>
        </div>
      </PageToolbar>
      <PageError message={error} onRetry={refresh} />
      <section className="panel data-panel">
        <div className="panel-heading">
          <div className="section-title-icon"><span className="quick-link-icon quick-link-icon--blue"><CarFront size={18} /></span><div><h3>Registered vehicles</h3><p>Vehicle details returned by the API</p></div></div>
          <span className="table-count">{rows.length} shown</span>
        </div>
        <DataTable columns={columns} rows={rows} loading={loading} emptyMessage={query ? "No vehicles match this search." : "No vehicles have been returned by the API."} />
      </section>

      {dialog && (
        <Modal
          title={dialog.vehicle ? "Edit vehicle" : "Add a vehicle"}
          description="Submit the vehicle fields expected by the FastAPI model."
          onClose={() => setDialog(null)}
        >
          <form onSubmit={submit} className="form-grid">
            {!dialog.vehicle && (
              <Field label="Vehicle ID">
                <input type="number" min="1" required value={dialog.values.id} onChange={(event) => setDialog({ ...dialog, values: { ...dialog.values, id: event.target.value } })} />
              </Field>
            )}
            <Field label="Owner ID">
              <input type="number" min="1" required value={dialog.values.user_id} onChange={(event) => setDialog({ ...dialog, values: { ...dialog.values, user_id: event.target.value } })} />
            </Field>
            <Field label="Registration number" hint="If the API rejects this value, check the exact vehicle-number constraint in Swagger.">
              <input type="text" required maxLength={20} value={dialog.values.vehicle_number} onChange={(event) => setDialog({ ...dialog, values: { ...dialog.values, vehicle_number: event.target.value } })} />
            </Field>
            <Field label="Vehicle type">
              <select value={dialog.values.vehicle_type} onChange={(event) => setDialog({ ...dialog, values: { ...dialog.values, vehicle_type: event.target.value } })}>
                <option value="Bike">Bike</option>
                <option value="Car">Car</option>
              </select>
            </Field>
            <FormActions onCancel={() => setDialog(null)} submitting={submitting} label={dialog.vehicle ? "Save vehicle" : "Add vehicle"} />
          </form>
        </Modal>
      )}
    </div>
  );
}
