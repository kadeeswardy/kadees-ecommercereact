import React from "react";

const Badge = ({ text }) => {
  return (
    <div className="bg-gradient-to-r from-cyan-600 to-blue-600 w-[92px] h-[35px] text-white flex justify-center items-center text-base font-semibold hover:shadow-lg hover:scale-105 duration-300 cursor-pointer rounded">
      {text}
    </div>
  );
};

export default Badge;
