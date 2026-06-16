import React, { useEffect } from "react";

const Counter = () => {

// state variable to store count
  const [count, setCount] = React.useState(0);  
  
  useEffect(() => {
    if (count > 0) { console.log(`Counter updated`); 
    }

    }, [count]);

  return (
    <div className="relative overflow-hidden bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-100 dark:border-slate-800/80 rounded-2xl p-6 mb-4 w-full max-w-md mt-8 shadow-md flex flex-col items-center text-center">
      
      {/* Background glow badge spotlight */}
      <div className="absolute -right-20 -bottom-20 w-48 h-48 rounded-full bg-violet-500/10 dark:bg-violet-500/5 blur-3xl pointer-events-none" />
      
      {/* display current count */}
      <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 flex flex-col items-center">
        Students Viewed: 
        <span className="text-5xl font-extrabold mt-3 bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent tracking-tight">
          {count}
        </span>
      </h2>

      {/* increment count by 1 when button is clicked */}
      <button 
        className="mt-6 w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-98 hover:shadow-lg hover:shadow-indigo-500/25 dark:hover:shadow-indigo-500/10 transition-all duration-200 cursor-pointer select-none" 
        onClick={() => setCount(count + 1)}
      >
        View Student
      </button>

    </div>
  )
};

export default Counter;