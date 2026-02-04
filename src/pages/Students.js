import React, { useState, useEffect } from "react";
import axios from "axios";
import StudentComponent from "../components/StudentComponent";
import "./Students.css";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [apiUsers, setApiUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    course: "",
    year: "",
  });

  useEffect(() => {
    // Initial local students data
    const initialStudents = [
      { id: 1, name: "John Doe", course: "Computer Science", year: "3rd Year" },
      {
        id: 2,
        name: "Jane Smith",
        course: "Information Technology",
        year: "2nd Year",
      },
      {
        id: 3,
        name: "Mike Johnson",
        course: "Software Engineering",
        year: "4th Year",
      },
    ];

    // Initialize with local students
    setStudents(initialStudents);

    // Fetch data from API
    fetchApiData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchApiData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );
      // Transform API data to match our student format
      const transformedUsers = response.data.slice(0, 5).map((user) => ({
        id: `api-${user.id}`,
        name: user.name,
        email: user.email,
        company: user.company.name,
        city: user.address.city,
      }));
      setApiUsers(transformedUsers);
    } catch (err) {
      setError("Failed to fetch data from API. Please try again later.");
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStudent = (id, updatedData) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id ? { ...student, ...updatedData } : student,
      ),
    );
  };

  const handleAddStudent = () => {
    if (newStudent.name && newStudent.course && newStudent.year) {
      const student = {
        id: Date.now(),
        ...newStudent,
      };
      setStudents([...students, student]);
      setNewStudent({ name: "", course: "", year: "" });
      setShowAddForm(false);
    }
  };

  const handleInputChange = (field, value) => {
    setNewStudent((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRetryApi = () => {
    fetchApiData();
  };

  return (
    <div className="students-container">
      <div className="students-header">
        <h1>Students Management</h1>
        <button
          className="btn-add-student"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Cancel" : "+ Add Student"}
        </button>
      </div>

      {showAddForm && (
        <div className="add-student-form">
          <h3>Add New Student</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Student Name"
              value={newStudent.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Course"
              value={newStudent.course}
              onChange={(e) => handleInputChange("course", e.target.value)}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Year"
              value={newStudent.year}
              onChange={(e) => handleInputChange("year", e.target.value)}
              className="form-input"
            />
            <button className="btn-submit" onClick={handleAddStudent}>
              Add Student
            </button>
          </div>
        </div>
      )}

      <div className="section">
        <h2 className="section-title">Local Students</h2>
        <div className="students-grid">
          {students.map((student) => (
            <StudentComponent
              key={student.id}
              id={student.id}
              name={student.name}
              course={student.course}
              year={student.year}
              onUpdate={handleUpdateStudent}
            />
          ))}
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">API Data (JSONPlaceholder Users)</h2>

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading data from API...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error-message">⚠️ {error}</p>
            <button className="btn-retry" onClick={handleRetryApi}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && apiUsers.length > 0 && (
          <div className="api-users-grid">
            {apiUsers.map((user) => (
              <div key={user.id} className="api-user-card">
                <div className="user-avatar">{user.name.charAt(0)}</div>
                <div className="user-info">
                  <h3>{user.name}</h3>
                  <p>
                    <span className="label">Email:</span> {user.email}
                  </p>
                  <p>
                    <span className="label">Company:</span> {user.company}
                  </p>
                  <p>
                    <span className="label">City:</span> {user.city}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
