import React from "react";
import Content1 from "/src/assets/Content1.png";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

const Featuresbottom = () => {
  return (
    <div className="flex flex-col justify-center w-full p-12 text-center items-center">
      <div className="flex items-center flex-col max-w-[800px] gap-3 text-center ">
        <h4 className="font-medium  text-[16px] text-[#6941C6] bg-[#F9F5FF] w-[100px] h-[28px] rounded-xl">
          Features
        </h4>
        <h1 className="font-medium text-gray-900 text-2xl">
          Cutting-edge features for advanced analytics
        </h1>
        <p className="text-gray-500 text-base ">
          Powerful, self-serve product and growth analytics to help you convert,
          engage, and retain more users. Trusted by over 4,000 startups.
        </p>
        <img
          src={Content1}
          className="h-full w-full object-cover m-6"
          alt="dashboard"
        />
      </div>
      <div className="grid grid-cols-3 gap-3 text-center mx-auto px-3  pb-6 max-width-[800px] ">
        <div className="gap-3 max-w-[384px] max-h-[222px]">
          <MailOutlineIcon />
          <h3 className="font-medium text-[20px] text-gray-800">
            Share team inboxes
          </h3>
          <p className="font-normal text-gray-600 text-[16px]">
            Whether you have a team of 2 or 200, our shared team inboxes keep
            everyone on the same page and in the loop.
          </p>
          <button className="text-base p-2 text-purple-600">
            Learn more{" "}
            <span>
              <ArrowForwardIcon />{" "}
            </span>
          </button>
        </div>
        <div className="gap-3 max-w-[384px] max-h-[222px]">
          <MailOutlineIcon />
          <h3 className="font-medium text-[20px] text-gray-800">
            Deliver instant answers
          </h3>
          <p className="font-normal text-gray-600 text-[16px]">
            An all-in-one customer service platform that helps you balance
            everything your customers need to be happy.
          </p>
          <button className="text-base p-2 text-purple-600">
            Learn more{" "}
            <span>
              <ArrowForwardIcon />{" "}
            </span>
          </button>
        </div>
        <div className="gap-3  max-w-[384px] max-h-[222px]">
          <MailOutlineIcon />
          <h3 className="font-medium text-[20px] text-gray-800">
            Manage your team with reports
          </h3>
          <p className="font-normal text-gray-600 text-[16px]">
            Measure what matters with Untitled's easy-to-use reports. You can
            filter, export, and drilldown on the data in a couple clicks.
          </p>
          <button className="text-base p-2 text-purple-600">
            Learn more{" "}
            <span>
              <ArrowForwardIcon />{" "}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Featuresbottom;
