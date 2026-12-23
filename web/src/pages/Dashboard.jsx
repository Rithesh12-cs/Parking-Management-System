import {
  ArrowUpRight,
  CarFront,
  CircleDollarSign,
  ParkingSquare,
  TicketCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard.jsx";
import { PageError } from "../components/PageElements.jsx";
import useApiResource from "../hooks/useApiResource.js";
import { getActiveParking } from "../services/parkingService.js";
import { getPayments } from "../services/paymentService.js";
import { getAvailableSlots, getSlots } from "../services/slotService.js";
import { getVehicles } from "../services/vehicleService.js";
import { getRevenue, toRows } from "../utils/data.js";

function count(data) {
  return data === null ? null : toRows(data).length;
}

export default function Dashboard() {
  const vehicles = useApiResource(getVehicles);
  const slots = useApiResource(getSlots);
  const available = useApiResource(getAvailableSlots);
  const active = useApiResource(getActiveParking);
  const payments = useApiResource(getPayments);

  const slotRows = toRows(slots.data);
  const occupiedCount =
    slots.data === null
      ? null
      : slotRows.filter((slot) => String(slot.status ?? "").toLowerCase() === "occupied").length;
  const revenue = payments.data === null ? null : getRevenue(payments.data);

  return (
    <div className="dashboard-page">
      <div className="welcome-strip">
        <div>
          <div className="eyebrow">OVERVIEW</div>
          <h2>Parking at a glance</h2>
          <p>Live totals are calculated from the connected FastAPI responses.</p>
        </div>
        <div className="welcome-icon"><ParkingSquare size={25} /></div>
      </div>

      <div className="stats-grid">
        <StatCard title="Registered vehicles" value={count(vehicles.data)} note="Vehicles in the API" icon={CarFront} tone="blue" />
        <StatCard title="Total parking slots" value={count(slots.data)} note="All configured slots" icon={ParkingSquare} tone="violet" />
        <StatCard title="Available slots" value={count(available.data)} note="Currently available" icon={ArrowUpRight} tone="green" />
        <StatCard title="Occupied slots" value={occupiedCount} note="Based on slot status" icon={TicketCheck} tone="orange" />
        <StatCard title="Vehicles parked" value={count(active.data)} note="Active parking records" icon={CarFront} tone="blue" />
        <StatCard
          title="Total revenue"
          value={revenue === null ? "—" : revenue.toLocaleString()}
          note={revenue === null ? "No numeric amount data returned" : "Sum of completed parking amounts"}
          icon={CircleDollarSign}
          tone="green"
        />
      </div>

      <div className="dashboard-bottom">
        <section className="panel integration-panel">
          <div className="panel-heading">
            <div><h3>Data connections</h3><p>Endpoint status from your API responses</p></div>
          </div>
          <div className="connection-list">
            {[
              ["Vehicles", vehicles],
              ["Parking slots", slots],
              ["Available slots", available],
              ["Parking records (active derived)", active],
              ["Payments", payments],
            ].map(([label, resource]) => (
              <div className="connection-row" key={label}>
                <span className={`connection-dot${resource.error ? " connection-dot--error" : ""}`} />
                <span>{label}</span>
                <strong>
                  {resource.loading ? "Loading" : resource.error ? "Unavailable" : "Connected"}
                </strong>
                {resource.error && <span className="connection-error" title={resource.error}>!</span>}
              </div>
            ))}
          </div>
          <p className="muted-caption">Active vehicles are derived from parking records; other totals use their respective API responses.</p>
        </section>
        <section className="panel quick-links-panel">
          <div className="panel-heading"><div><h3>Quick access</h3><p>Go to a management area</p></div></div>
          <div className="quick-links">
            <Link to="/vehicles"><span className="quick-link-icon quick-link-icon--blue"><CarFront size={18} /></span><span><strong>Manage vehicles</strong><small>View and update registrations</small></span><ArrowUpRight size={17} /></Link>
            <Link to="/slots"><span className="quick-link-icon quick-link-icon--green"><ParkingSquare size={18} /></span><span><strong>Manage parking slots</strong><small>Check facility availability</small></span><ArrowUpRight size={17} /></Link>
            <Link to="/parking"><span className="quick-link-icon quick-link-icon--orange"><TicketCheck size={18} /></span><span><strong>Parking records</strong><small>Review active and past visits</small></span><ArrowUpRight size={17} /></Link>
            <Link to="/payments"><span className="quick-link-icon quick-link-icon--violet"><CircleDollarSign size={18} /></span><span><strong>Payment history</strong><small>Inspect returned payment data</small></span><ArrowUpRight size={17} /></Link>
          </div>
        </section>
      </div>
      <div className="dashboard-errors">
        {[vehicles, slots, available, active, payments].map((resource, index) =>
          resource.error ? <PageError key={index} message={resource.error} onRetry={resource.refresh} /> : null,
        )}
      </div>
    </div>
  );
}
