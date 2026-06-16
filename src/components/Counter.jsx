import React, { useEffect } from "react";

const Counter = () => {

// state variable to store count
  const [count, setCount] = React.useState(0);  
  
  useEffect(() => {
    if (count > 0) { console.log(`Counter updated`); 
    }

    }, [count]);

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-4 w-full max-w-md mt-8">
      {/* display current count */}
        <h2 className="text-2xl font-bold mb-4">Students Viewed: {count}

        </h2>


       {/* increment count by 1 when button is clicked */}
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={() => setCount(count + 1)}>View Student
            
        </button>



    </div>
  )
};

export default Counter;