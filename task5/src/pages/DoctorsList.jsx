import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Listpages.css";


export default function DoctorsList() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/doctors").then((res) => {
      setDoctors(res.data);
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Doctors List</h2>
      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
      <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialization</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.id}>
              <td>{doc.id}</td>
              <td>{doc.name}</td>
              <td>{doc.specialization}</td>
              <td>{doc.contact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
