import React from "react";
import nf from "../assets/Not Found img.jpg";
const NotFound = () => {
  return (
    <div className="w-full bg-gray-200">
      <img className="mx-auto h-auto w-2/3" src={nf} alt="" />
    </div>
  );
};

export default NotFound;
