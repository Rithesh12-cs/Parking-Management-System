import { useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Vehicles from "./pages/Vehicles.jsx";
import Slots from "./pages/Slots.jsx";
import Parking from "./pages/Parking.jsx";
import Payments from "./pages/Payments.jsx";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const notify = useCallback((type, message) => {
    setToast({ type, message, id: Date.now() });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 4200);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-shell">
        <Navbar onMenu={() => setSidebarOpen(true)} />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vehicles" element={<Vehicles notify={notify} />} />
            <Route path="/slots" element={<Slots notify={notify} />} />
            <Route path="/parking" element={<Parking notify={notify} />} />
            <Route path="/payments" element={<Payments notify={notify} />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
      {toast && (
        <div className={`toast toast--${toast.type}`} role="status" key={toast.id}>
          <span className="toast-dot" />
          {toast.message}
          <button onClick={() => setToast(null)} aria-label="Dismiss notification">×</button>
        </div>
      )}
    </div>
  );
}
