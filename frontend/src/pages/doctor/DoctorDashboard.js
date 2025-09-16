import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./DoctorDashboard.css";

export default function DoctorDashboard() {
  const [search, setSearch] = useState("");
  const [calendarDate, setCalendarDate] = useState(new Date());
  const navigate = useNavigate();
  // Dummy appointments

  // Handler for calendar date change
  const handler = (CurDate) => {
    setCalendarDate(CurDate);
    // No alert
  };
  const appointments = [
    {
      id: 1,
      student: "John Doe",
      sex: "Male",
      time: "10:00 AM",
      date: "2025-08-30",
    },
    {
      id: 2,
      student: "Jane Smith",
      sex: "Female",
      time: "11:30 AM",
      date: "2025-08-30",
    },
    {
      id: 3,
      student: "Rahul Kumar",
      sex: "Male",
      time: "02:00 PM",
      date: "2025-09-01",
    },
  ];

  // Format date to YYYY-MM-DD for comparison
  const formatDate = (dateObj) => {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
    const dd = String(dateObj.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  // Filter appointments by search and selected date
  const filteredAppointments = appointments.filter(
    (a) =>
      a.student.toLowerCase().includes(search.toLowerCase()) &&
      a.date === formatDate(calendarDate)
  );

  // Custom navigation: only show month navigation, expand label
  const customNavigation = ({ date, label, locale, view }) => {
    return <div className="calendar-month-label-expanded">{label}</div>;
  };

  return (
    <div className="doctor-dashboard-container">
      {/* Main Content */}
      <div className="main-content">
        {/* Search bar */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search student..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Appointments */}
        <div className="appointments">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((a) => (
              <div
                key={a.id}
                className="appointment-card"
                onClick={() => navigate(`/appointment/99`)}
                style={{ cursor: "pointer" }}
              >
                <h4 className="appointment-name">{a.student}</h4>
                <p className="appointment-detail">Sex: {a.sex}</p>
                <p className="appointment-detail">Time: {a.time}</p>
              </div>
            ))
          ) : (
            <p className="no-appointments">No appointments found</p>
          )}
        </div>
      </div>

      {/* Calendar Section */}
      <div className="calendar-section">
        <div className="calendar-placeholder">
          <h3>Calendar</h3>
          <div
            className="calendar-box"
            style={{ background: "none", height: "auto", padding: 0 }}
          >
            <Calendar
              onChange={handler}
              value={calendarDate}
              prev2Label={null}
              next2Label={null}
              navigationLabel={customNavigation}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
