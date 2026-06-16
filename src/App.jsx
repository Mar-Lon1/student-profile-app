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
      className={`min-h-screen ${darkMode ? "bg-slate-950 text-slate-100" : "bg-gradient-to-tr from-indigo-50/70 via-purple-50/40 to-pink-50/70 text-slate-800"} flex flex-col items-center justify-center relative px-4 py-12 md:py-20 overflow-hidden transition-colors duration-500`}
    >
      {/* Background abstract decoration blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-violet-400/15 dark:bg-violet-600/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-400/15 dark:bg-indigo-600/5 blur-3xl pointer-events-none" />

      <div className="w-full max-w-5xl flex flex-col items-center z-10">
        
        {/* App heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center tracking-tight mb-2 bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600 dark:from-violet-400 dark:via-indigo-400 dark:to-fuchsia-400 bg-clip-text text-transparent select-none">
          Student Profile App
        </h1>
        <p className="text-sm font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-8 select-none">
          Academic Dashboard
        </p>

        {/* theme toggle button */}
        <div className="mb-8 text-center">
          <button
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-semibold text-sm shadow-sm border backdrop-blur-md transition-all duration-300 cursor-pointer select-none bg-white/80 border-slate-200/80 text-slate-700 hover:border-violet-300 hover:shadow-indigo-500/10 dark:bg-slate-950/60 dark:border-slate-800/80 dark:text-slate-200 dark:hover:border-violet-700 dark:hover:shadow-violet-500/5 active:scale-95"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <>
                <svg className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.46 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd"/>
                </svg>
                Switch to Light Mode
              </>
            ) : (
              <>
                <svg className="w-4 h-4 text-indigo-500 fill-indigo-500" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
                </svg>
                Switch to Dark Mode
              </>
            )}
          </button>
        </div>

        {/* welcome message */}
        <div className="h-14 flex items-center justify-center mb-4">
          <h2 className={`text-center text-sm font-semibold tracking-wide transition-all duration-500 inline-flex items-center gap-2 ${message ? "opacity-100 translate-y-0 px-4 py-2 rounded-xl border bg-violet-50/70 border-violet-100 text-violet-700 dark:bg-violet-950/20 dark:border-violet-900/40 dark:text-violet-300 shadow-sm" : "opacity-0 -translate-y-2 pointer-events-none"}`}>
            {message && <span className="w-1.5 h-1.5 rounded-full bg-violet-500 dark:bg-violet-400 animate-pulse" />}
            {message}
          </h2>
        </div>

        {/* Render Student Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-4 justify-items-center mb-8">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>

        {/* Counter Component */}
        <div className="flex justify-center w-full px-4">
          <Counter />
        </div>

      </div>
    </div>
  );
};
export default App;
