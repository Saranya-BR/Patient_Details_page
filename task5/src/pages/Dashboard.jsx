import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

export default function Dashboard() {
  const [data, setData] = useState({
    doctors: [],
    patients: [],
    appointments: [],
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const [doctorsRes, patientsRes, appointmentsRes] = await Promise.all([
        axios.get("http://localhost:5000/doctors"),
        axios.get("http://localhost:5000/patients"),
        axios.get("http://localhost:5000/appointments"),
      ]);

      setData({
        doctors: doctorsRes.data,
        patients: patientsRes.data,
        appointments: appointmentsRes.data,
      });
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      
      <aside className="sidebar">
        <h2>🏥 MedCare</h2>
        <nav>
          <button onClick={() => navigate("/dashboard")}>Dashboard</button>
          <button onClick={() => navigate("/patients")}>Patients</button>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

     
      <main className="main-content">
        
        <header className="header">
          <h1>Welcome, Doctor 👩‍⚕️</h1>
          <p>{new Date().toLocaleDateString()}</p>
        </header>

        <section className="cards">
          <div
            className="card doctors"
            onClick={() => navigate("/doctors")}
            style={{ cursor: "pointer" }}
          >
            <h3>Total Doctors</h3>
            <p>{data.doctors.length}</p>
          </div>

          <div
            className="card patients"
            onClick={() => navigate("/patients")}
            style={{ cursor: "pointer" }}
          >
            <h3>Total Patients</h3>
            <p>{data.patients.length}</p>
          </div>

          <div
            className="card appointments"
            onClick={() => navigate("/appointments")}
            style={{ cursor: "pointer" }}
          >
            <h3>Total Appointments</h3>
            <p>{data.appointments.length}</p>
          </div>
        </section>

        <section className="recent">
          <h2>Recent Appointments</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.appointments.slice(-5).map((appt) => {
                const patient = data.patients.find(
                  (p) => p.id === appt.patientId
                );
                const doctor = data.doctors.find(
                  (d) => d.id === appt.doctorId
                );
                return (
                  <tr key={appt.id}>
                    <td>{appt.id}</td>
                    <td>{patient ? patient.name : "Unknown"}</td>
                    <td>{doctor ? doctor.name : "Unknown"}</td>
                    <td>{appt.date}</td>
                    <td>{appt.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
