import { Menu, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

const titles = {
  "/": ["Dashboard", "Here’s what’s happening in your parking facility."],
  "/vehicles": ["Vehicles", "Manage registered vehicles."],
  "/slots": ["Parking slots", "Manage capacity and slot availability."],
  "/parking": ["Parking records", "Track vehicle entry and exit."],
  "/payments": ["Payments", "Review recorded parking payments."],
};

export default function Navbar({ onMenu }) {
  const { pathname } = useLocation();
  const [title, subtitle] = titles[pathname] || titles["/"];

  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation">
        <Menu size={21} />
      </button>
      <div className="page-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="topbar-right">
        <div className="api-indicator"><span className="connection-dot" /> API dashboard</div>
        <div className="avatar" aria-label="Administrator">A</div>
      </div>
    </header>
  );
}
