import React from "react";
import Logos from "/src/assets/Logos.png";

const Proof = () => {
  return (
    <div className="py-10">
      <div className="w-full flex items-center justify-center mx-auto pt-12 mt-4 mb-6">
        <p className="text-base text-gray-500 ">
          Join 4,000+ companies already growing
        </p>
      </div>
      <div className="flex items-center p-4 justify-center">
        <img src={Logos} className="" alt="" />
      </div>
    </div>
  );
};

export default Proof;
