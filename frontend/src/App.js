// import React, { useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
// import LoginPage from './pages/patient/LoginPage';
// import Dashboard from './pages/patient/Dashboard';
// import AppointmentBooking from './pages/patient/AppointmentBooking';
// import InitialProfile from './pages/patient/InitialProfileForm';
// import ProfilePage from './pages/patient/ProfilePage';

// function LoginRedirect() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const token = params.get("token");
//     const firstLogin = params.get("firstLogin");

//     if (token) {
//       localStorage.setItem("token", token);
//     }

//     if (firstLogin === "true") {
//       navigate("/initial-profile");
//     } else {
//       navigate("/dashboard");
//     }
//   }, [location, navigate]);

//   return <p>Redirecting...</p>;
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LoginPage />} />
//         <Route path="/login" element={<LoginRedirect />} />
//         <Route path="/initial-profile" element={<InitialProfile />} />
//         <Route path="/dashboard" element={<Dashboard />}>
//           <Route path="book" element={<AppointmentBooking />} />
//           <Route path="profile" element={<ProfilePage />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./pages/patient/Navbar";
import LoginPage from "./pages/patient/LoginPage";
import Dashboard from "./pages/patient/Dashboard";
import AppointmentBooking from "./pages/patient/AppointmentBooking";
import InitialProfile from "./pages/patient/InitialProfileForm";
import ProfilePage from "./pages/patient/ProfilePage";
import VisitHistory from "./pages/patient/VisitHistory";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import "./index.css";
import PatientAppointments from "./pages/patient/PatientAppointments";

function LoginRedirect() {
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const firstLogin = params.get("firstLogin");

    if (token) {
      localStorage.setItem("token", token);
    }

    if (firstLogin === "true") {
      navigate("/initial-profile");
    } else {
      navigate("/dashboard");
    }
  }, [location, navigate]);

  return (
    <div className="flex justify-center items-center h-screen bg-[#f2f2f2] text-[#89288f] font-semibold">
      Redirecting...
    </div>
  );
}

function App() {
  return (
    <Router>
      {/* Render Navbar on all routes except login and login redirect paths */}
      <Routes>
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/login" element={<LoginRedirect />} />
                <Route path="/initial-profile" element={<InitialProfile />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/appointment" element={<AppointmentBooking />} />
                <Route path="/history" element={<VisitHistory />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/docdashboard" element={<DoctorDashboard />} />
                <Route path="/appointment/99" element={<PatientAppointments/>} />
              </Routes>
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
