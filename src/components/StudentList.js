import React from "react";

const StudentList = ({ students }) => {
  return (
    <div>
      <h2>📚 Student List</h2>

      {students.length === 0 ? (
        <p>No students added yet</p>
      ) : (
        students.map((student, index) => (
          <div
            key={index}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px 0",
            }}
          >
            <p><b>Name:</b> {student.name}</p>
            <p><b>Age:</b> {student.age}</p>
            <p><b>Course:</b> {student.course}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default StudentList;