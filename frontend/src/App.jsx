// frontend/src/App.jsx
// Root of the Hospital Management frontend (React + Tailwind)

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PatientLogin from "./pages/PatientLogin";
import PatientDashboard from "./pages/PatientDashboard";
import Pharmacy from "./pages/Pharmacy";
import Ambulance from "./pages/Ambulance";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<PatientLogin />} />
          <Route path="/dashboard" element={<PatientDashboard />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/ambulance" element={<Ambulance />} />
        </Routes>
      </div>
    </Router>
  );
}
