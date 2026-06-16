import React from "react";


//StudentCard receives data from App.jsx through props
const StudentCard = ({ student }) => {
  const initials = student.name ? student.name.charAt(0) : "?";
  
  // Custom gradient based on student name for premium look
  const gradients = {
    Patrick: "from-amber-400 to-rose-500 text-white shadow-amber-500/30",
    Faisal: "from-emerald-400 to-cyan-500 text-white shadow-emerald-500/30",
    Mary: "from-violet-500 to-fuchsia-600 text-white shadow-fuchsia-500/30"
  };
  const avatarGradient = gradients[student.name] || "from-blue-400 to-indigo-500 text-white shadow-blue-500/30";

  // Custom colors for tags based on course
  const isDesign = student.course && student.course.toLowerCase().includes("design");
  const courseBadgeStyle = isDesign 
    ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200/50 dark:border-rose-800/40"
    : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/40";

  return (
    <div className="group relative w-full max-w-sm bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-100 dark:border-slate-800/80 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col items-center text-center overflow-hidden">
      
      {/* Dynamic top gradient bar */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${avatarGradient}`} />

      {/* Avatar Container */}
      <div className="relative mb-4 mt-2">
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-3xl font-bold shadow-lg transform group-hover:scale-105 transition-transform duration-300`}>
          {initials}
        </div>
        <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900 flex items-center justify-center" title="Online">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </div>
      </div>

      {/* Display Student name */}
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors duration-200">
        {student.name}
      </h2>

      {/* Display student age */}
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 mb-4">Age: {student.age}</p>

      {/* Display student course */}
      <div className="w-full pt-4 border-t border-slate-100 dark:border-slate-800/60">
        <p className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide ${courseBadgeStyle}`}>Course: {student.course}</p>
      </div>

    </div>
  );
};

export default StudentCard;
