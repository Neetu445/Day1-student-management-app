import React, { useState } from "react";

const StudentForm = ({ onAddStudent }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation (conditionals)
    if (!formData.name || !formData.age || !formData.course) {
      alert("Please fill all fields");
      return;
    }

    onAddStudent(formData);

    setFormData({ name: "", age: "", course: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="age"
        placeholder="Enter Age"
        value={formData.age}
        onChange={handleChange}
      />

      <input
        name="course"
        placeholder="Enter Course"
        value={formData.course}
        onChange={handleChange}
      />

      <button type="submit">Add Student</button>
    </form>
  );
};

export default StudentForm;