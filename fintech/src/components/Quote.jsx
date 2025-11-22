import React from "react";
import Fictionlogo from "/src/assets/Fictionlogo.png";
import Avatar1 from "/src/assets/Avatar1.png";
const Quote = () => {
  return (
    <div className="flex flex-col justify-center w-full px-6 pt-12 pb-6  text-center bg-gray-50 items-center">
      <div className="flex items-center flex-col max-w-[800px] gap-3 pt-12 px-6 text-center">
        <img
          src={Fictionlogo}
          className="w-30 flex justify-center text-center  items-center  "
          alt="logo"
        />
        <h1 className="font-semibold text-2xl text-gray-900 ">
          We've been using Untitled to kick start every new project and can't
          imagine working without it.
        </h1>
        <img src={Avatar1} className="size-10 rounded-full" alt="" />
        <h4 className="text-gray-700 font-medium text-base">Candice Wu</h4>
        <h4 className="text-gray-500 font-medium text-base">
          Product Manager, Sisyphus
        </h4>
      </div>
    </div>
  );
};

export default Quote;
