import React from "react";
import "./PatientAppointments.css";

const PatientAppointments = () => {
  return (
    <div className="patient-appointments-container">
      <div className="patient-info">
        <h1>Student Name</h1>
        <h1>Student Age</h1>
        <h1>Student Sex</h1>
        <h1>Student Mail Id</h1>
      </div>
      <div className="section-title">Present Appointment</div>
      <div className="present-appointment">
        <p>Present Date: </p>
        <p>Present Appointment Notes: </p>
      </div>
      <div className="section-title">Future Appointment</div>
      <div className="future-appointment">
        <p>Date: </p>
        <p>Appointment Notes: </p>
      </div>
      <div className="section-title">Past Appointments</div>
      <div className="past-appointments-list">
        {/* Example of multiple past appointments */}
        <div className="future-appointment">
          <p>Date: </p>
          <p>Appointment Notes: </p>
        </div>
        <div className="future-appointment">
          <p>Date: </p>
          <p>Appointment Notes: </p>
        </div>
      </div>
    </div>
  );
};

export default PatientAppointments;
