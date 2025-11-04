import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./PatientDetails.css";

export default function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(`http://localhost:5000/patients/${id}`);
      setPatient(res.data);

      const docRes = await axios.get(`http://localhost:5000/doctors/${res.data.doctorId}`);
      setDoctor(docRes.data);
    }
    fetchData();
  }, [id]);

  if (!patient) return <p>Loading...</p>;

  return (
    <div className="patient-details">
      <h2>Patient Details</h2>
      <p>Current route: {location.pathname}</p>
      <div className="details-box">
        <p><strong>ID:</strong> {patient.id}</p>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Disease:</strong> {patient.disease}</p>
        <p><strong>Doctor:</strong> {doctor?.name}</p>
      </div>

      <button onClick={() => navigate(-1)}>Back to Patients</button>
    </div>
  );
}
