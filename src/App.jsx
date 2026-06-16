import React, { useEffect, useState } from "react";
import Counter from "./components/Counter";
import StudentCard from "./components/StudentCard";

const App = () => {
  //STUDENTS ARRAY
  const students = [
    {id:1, name: "Patrick", age: 25, course: "Software Engineering" },
    { id:2,name: "Faisal", age: 22, course: "Software Engineering" },
    { id:3, name: "Mary", age: 24, course: "UI/UX Design" },
  ];

  //dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // welcome message state
  const [message, setMessage] = useState("");

  useEffect(() => {
    console.log("Application started");

    //timer
    const timer = setTimeout(() => {
      setMessage("Welcome Student");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} flex flex-col items-center justify-center`}
    >
      {/* App heading */}
      <h1 className="text-4xl font-bold text-center mb-8">
        Student Profile App
      </h1>

      {/* theme toggle button */}
      <div className="mb-8 text-center">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>
      </div>

      {/* welcome message */}
      <h2 className="text-center text-xl mb-8">{message}</h2>

      {/* Render Student Cards */}

      <div className="flex flex-col items-center">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>

      {/* Counter Component */}

      <div className="flex justify-center">
        <Counter />
      </div>
    </div>
  );
};
export default App;
