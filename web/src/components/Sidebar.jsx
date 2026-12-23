import { NavLink } from "react-router-dom";
import {
  CarFront,
  CircleDollarSign,
  LayoutDashboard,
  ParkingSquare,
  TicketCheck,
  X,
} from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/vehicles", label: "Vehicles", icon: CarFront },
  { to: "/slots", label: "Parking slots", icon: ParkingSquare },
  { to: "/parking", label: "Parking records", icon: TicketCheck },
  { to: "/payments", label: "Payments", icon: CircleDollarSign },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar${open ? " sidebar--open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><ParkingSquare size={22} /></div>
          <div>
            <strong>Parkwise</strong>
            <span>Management</span>
          </div>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation">
            <X size={19} />
          </button>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) => `nav-link${isActive ? " nav-link--active" : ""}`}
            >
              <Icon size={19} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="connection-dot" />
          <span>FastAPI integration</span>
        </div>
      </aside>
    </>
  );
}
