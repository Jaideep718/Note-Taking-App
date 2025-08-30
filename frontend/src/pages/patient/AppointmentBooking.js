import React, { useState, useEffect } from "react";
import "./AppointmentBooking.css";

const doctorsSample = [
  {
    _id: "1",
    name: "Dr. Aarti Sharma",
    specialization: "Cardiology",
    weeklySlots: [
      { day: "Monday", times: ["09:00", "10:00"] },
      { day: "Wednesday", times: ["14:00", "15:00"] },
    ],
  },
  {
    _id: "2",
    name: "Dr. Rahul Verma",
    specialization: "Neurology",
    weeklySlots: [
      { day: "Tuesday", times: ["11:00", "13:00"] },
      { day: "Thursday", times: ["09:00"] },
    ],
  },
  {
    _id: "3",
    name: "Dr. Meera Joshi",
    specialization: "Orthopedics",
    weeklySlots: [{ day: "Friday", times: ["10:00", "11:00"] }],
  },
];

const getNextDateForDay = (dayName) => {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const today = new Date();
  const dayIndex = days.indexOf(dayName);
  const diff = (dayIndex + 7 - today.getDay()) % 7 || 7;
  const nextDate = new Date();
  nextDate.setDate(today.getDate() + diff);
  return nextDate.toISOString().split("T")[0];
};

export default function AppointmentBooking() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [availableTimes, setAvailableTimes] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  useEffect(() => {
    setDoctors(doctorsSample);
  }, []);

  useEffect(() => {
    if (selectedDoctorId) {
      const doc = doctors.find((d) => d._id === selectedDoctorId);
      if (doc && selectedDate) {
        const weekday = new Date(selectedDate).toLocaleDateString("en-US", {
          weekday: "long",
        });
        const slot = doc.weeklySlots.find((s) => s.day === weekday);
        setAvailableTimes(slot ? slot.times : []);
      } else {
        setAvailableTimes([]);
      }
      setSelectedTime("");
    } else {
      setAvailableTimes([]);
    }
  }, [selectedDoctorId, selectedDate, doctors]);

  const bookAppointment = () => {
    if (!selectedDoctorId || !selectedDate || !selectedTime) {
      alert("Please select doctor, date, and time");
      return;
    }
    alert(
      `Appointment booked with doctor ID ${selectedDoctorId} on ${selectedDate} at ${selectedTime}`
    );
    setSelectedDoctorId("");
    setSelectedDate("");
    setSelectedTime("");
    setAvailableTimes([]);
  };

  return (
    <div className="appointment-container">
      <h2 className="appointment-title">Book an Appointment</h2>

      <div className="appointment-form">
        <div>
          <label className="appointment-label">Select Doctor</label>
          <select
            className="appointment-select"
            value={selectedDoctorId}
            onChange={(e) => setSelectedDoctorId(e.target.value)}
          >
            <option value="">Choose a doctor</option>
            {doctors.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name} ({d.specialization})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="appointment-label">Select Date</label>
          <input
            type="date"
            className="appointment-input"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div>
          <label className="appointment-label">Select Time</label>
          <select
            className="appointment-select"
            value={selectedTime}
            disabled={availableTimes.length === 0}
            onChange={(e) => setSelectedTime(e.target.value)}
          >
            <option value="">Choose time</option>
            {availableTimes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={bookAppointment}
          className="appointment-btn"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
}
