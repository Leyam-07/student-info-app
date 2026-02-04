import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Student Info App</h1>
        <p className="hero-subtitle">
          A modern web application built with React for managing student
          information
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Component-Based</h3>
            <p>Built with reusable React components for maintainability</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>State Management</h3>
            <p>Efficient state management with React hooks</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛣️</div>
            <h3>Client-Side Routing</h3>
            <p>Seamless navigation with React Router</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>API Integration</h3>
            <p>Real-time data fetching from external APIs</p>
          </div>
        </div>

        <div className="tech-stack">
          <h2>Technologies Used</h2>
          <div className="tech-badges">
            <span className="tech-badge">React</span>
            <span className="tech-badge">React Router</span>
            <span className="tech-badge">Axios</span>
            <span className="tech-badge">CSS3</span>
            <span className="tech-badge">JavaScript ES6+</span>
          </div>
        </div>

        <div className="course-info">
          <h2>Course Information</h2>
          <div className="info-card">
            <p>
              <strong>Course:</strong> Web Development Frameworks
            </p>
            <p>
              <strong>Activity:</strong> Student Info App Development
            </p>
            <p>
              <strong>Objective:</strong> Demonstrate proficiency in modern web
              development
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
