import React from "react";


//StudentCard receives data from App.jsx through props
const StudentCard = ({ student }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-4 w-full max-w-md">
        {/* Display Student name */}
      <h2>{student.name}</h2>

    {/* Display student age */}
      <p>Age: {student.age}</p>

     {/* Display student course */}
      <p>Course: {student.course}</p>
    </div>
  );
};

export default StudentCard;
