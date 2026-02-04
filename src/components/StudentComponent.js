import React, { useState } from "react";
import "./StudentComponent.css";

const StudentComponent = ({ name, course, year, id, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({ name, course, year });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    onUpdate(id, editedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData({ name, course, year });
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditedData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="student-card">
      <div className="student-avatar">
        <span>{name.charAt(0).toUpperCase()}</span>
      </div>

      <div className="student-info">
        {isEditing ? (
          <>
            <input
              type="text"
              className="student-input"
              value={editedData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Student Name"
            />
            <input
              type="text"
              className="student-input"
              value={editedData.course}
              onChange={(e) => handleChange("course", e.target.value)}
              placeholder="Course"
            />
            <input
              type="text"
              className="student-input"
              value={editedData.year}
              onChange={(e) => handleChange("year", e.target.value)}
              placeholder="Year"
            />
          </>
        ) : (
          <>
            <h3 className="student-name">{name}</h3>
            <p className="student-detail">
              <span className="detail-label">Course:</span> {course}
            </p>
            <p className="student-detail">
              <span className="detail-label">Year:</span> {year}
            </p>
          </>
        )}
      </div>

      <div className="student-actions">
        {isEditing ? (
          <>
            <button
              className="btn btn-save"
              onClick={handleSave}
              aria-label="Save changes"
            >
              Save
            </button>
            <button
              className="btn btn-cancel"
              onClick={handleCancel}
              aria-label="Cancel editing"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            className="btn btn-edit"
            onClick={handleEdit}
            aria-label="Edit student information"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default StudentComponent;
