import React from "react";

const Heading = ({ heading }) => {
  return (
    <div className="mb-8">
      <h2 className="text-4xl font-bold text-primeColor pb-2">{heading}</h2>
      <div className="w-16 h-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded"></div>
    </div>
  );
};

export default Heading;
