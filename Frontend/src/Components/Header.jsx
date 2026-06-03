import React from "react";
import logo from "../assets/logowebsite11.png"; // apna logo ka path yahan import karo
import { useLocation } from "react-router-dom";
export default function Header({ toggleSidebar }) {
  const location = useLocation();

  const hideButton =
    location.pathname === "/login" || location.pathname === "/Register" ;
  return (
    <div className="d-flex justify-content-between align-items-center  btn-custom text-white px-3 py-3 shadow fixed-top">
      {/* Left Section: Sidebar Toggle + Logo */}
      <div className="d-flex align-items-center">
        {/* Sidebar Toggle Button */}

        {!hideButton && (
          <button
            onClick={toggleSidebar}
            className="btn btn-outline-light btn-sm me-2"
          >
            ☰
          </button>
        )}

        {/* Logo */}
        <img
          src={logo}
          alt="Logo"
          className="img-fluid me-2"
          style={{ width: "40px", height: "40px", borderRadius: "50%" }}
        />
      </div>

      {/* Hospital Name */}
      <h1 className="h5 text-center mb-0 fw-bold flex-grow-1">
        Spherehealth Medical Solutions
      </h1>

      {/* Doctor Name */}
      <span className="fw-semibold small">Dr. Sandeep</span>
    </div>
  );
}
