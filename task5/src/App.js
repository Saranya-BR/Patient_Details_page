import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PatientsList from "./pages/PatientsList";
import PatientDetails from "./pages/PatientDetails";
import DoctorsList from "./pages/DoctorsList";
import AppointmentsList from "./pages/AppointmentsList";

export default function App() {
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patients" element={<PatientsList />} />
        <Route path="/patients/:id" element={<PatientDetails />} />
        <Route path="/doctors" element={<DoctorsList />} />
        <Route path="/appointments" element={<AppointmentsList />} />
      </Routes>
    </Router>
  );
}
