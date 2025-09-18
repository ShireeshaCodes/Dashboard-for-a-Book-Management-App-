// src/components/Spinner.jsx
import React from "react";

const Spinner = ({ size = 24, duration = 4 }) => {
  const dimension = size * 4; // Tailwind w- and h- scale
  return (
    <div className="flex justify-center items-center py-10">
      <div
        className={`border-8 border-t-8 border-gray-300 border-t-blue-500 rounded-full animate-spin`}
        style={{
          width: `${dimension}px`,
          height: `${dimension}px`,
          animationDuration: `${duration}s`,
        }}
      ></div>
    </div>
  );
};

export default Spinner;
