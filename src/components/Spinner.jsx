import React from "react";
const Spinner = ({ fullScreen = true }) => {
  return (
    <div
      className={`flex justify-center items-center ${fullScreen ? "h-screen" : "h-40"}`}
    >
      <span className="loading loading-spinner loading-lg"></span>
    </div>
  );
};

export default Spinner;
