import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./HeaderComponent.css";

const HeaderComponent = ({ appTitle }) => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-brand">
          <h1 className="header-title">{appTitle}</h1>
          <span className="header-subtitle">Web Development Frameworks</span>
        </div>
        <nav className="header-nav">
          <Link
            to="/"
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/students"
            className={`nav-link ${location.pathname === "/students" ? "active" : ""}`}
          >
            Students
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default HeaderComponent;
