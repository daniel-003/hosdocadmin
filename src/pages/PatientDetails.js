import React from "react";
import { useParams } from "react-router-dom";

const PatientDetails = () => {
  const { id } = useParams();

  // Demo data (Replace with API later)
  const patients = {
    "#73847": {
      name: "Liam Johnson",
      dob: "1985-04-12",
      gender: "Male",
      lastAppointment: "2024-10-15",
      email: "liam.johnson@example.com",
      phone: "+1 555-123-4567",
      address: "123 Main Street, New York",
      notes: "Patient is undergoing regular heart checkups."
    },
    "#73848": {
      name: "Olivia Williams",
      dob: "1992-08-23",
      gender: "Female",
      lastAppointment: "2024-11-02",
      email: "olivia.williams@example.com",
      phone: "+1 555-654-7890",
      address: "456 Elm Avenue, Los Angeles",
      notes: "Patient recovering from surgery."
    }
  };

  const patient = patients[id];

  if (!patient)
    return <div className="p-10 text-red-500 text-xl">Patient not found</div>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">{patient.name}</h1>

      <div className="bg-white shadow-md rounded-xl p-6 w-[600px]">
        <p><strong>Patient ID:</strong> {id}</p>
        <p><strong>Date of Birth:</strong> {patient.dob}</p>
        <p><strong>Gender:</strong> {patient.gender}</p>
        <p><strong>Last Appointment:</strong> {patient.lastAppointment}</p>
        <p><strong>Email:</strong> {patient.email}</p>
        <p><strong>Phone:</strong> {patient.phone}</p>
        <p><strong>Address:</strong> {patient.address}</p>

        <div className="mt-4">
          <strong>Medical Notes:</strong>
          <p className="mt-1 text-gray-700">{patient.notes}</p>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
