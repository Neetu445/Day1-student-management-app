import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);
  const [showAdultsOnly, setShowAdultsOnly] = useState(false);

  // Add student (arrow function + spread operator)
  const addStudent = (studentData) => {
    setStudents((prevStudents) => [...prevStudents, studentData]);
  };

  // Filter logic
  const filteredStudents = showAdultsOnly
    ? students.filter((student) => Number(student.age) >= 20)
    : students;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🎓 Student Management System</h1>

      <StudentForm onAddStudent={addStudent} />

      <button onClick={() => setShowAdultsOnly(!showAdultsOnly)}>
        {showAdultsOnly ? "Show All Students" : "Show Age ≥ 20"}
      </button>

      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;