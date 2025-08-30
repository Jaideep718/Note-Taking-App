import React from "react";
import "./VisitHistory.css";

const visitsSample = [
  {
    doctor: "Dr. Aarti Sharma",
    date: "20 July 2025",
    notes: "Follow-up recommended for next month.",
  },
  {
    doctor: "Dr. Rahul Verma",
    date: "15 June 2025",
    notes: "Routine checkup; all parameters normal.",
  },
  {
    doctor: "Dr. Meera Joshi",
    date: "10 May 2025",
    notes: "Advised physical therapy for knee pain.",
  },
];

export default function VisitHistory() {
  return (
    <div className="visit-history-container">
      <h2 className="visit-history-title">Visit History</h2>
      <div className="visit-history-list">
        {visitsSample.map((visit, idx) => (
          <div key={idx} className="visit-card">
            <h3 className="visit-card-title">{visit.doctor}</h3>
            <p>
              <strong>Date:</strong> {visit.date}
            </p>
            <p>
              <strong>Notes:</strong> {visit.notes}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
