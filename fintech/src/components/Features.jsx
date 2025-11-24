import React from "react";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import OfflineBoltIcon from "@mui/icons-material/OfflineBolt";
import BarChartIcon from "@mui/icons-material/BarChart";
import TagFacesIcon from "@mui/icons-material/TagFaces";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";

const Features = () => {
  return (
    <>
      <div className="w-full items-center justify-center flex pt-12">
        <div className="flex max-w-[600px] items-center flex-col mx-auto">
          <h4 className="font-semibold text-[#6941C6]">Features</h4>
          <h1 className="font-semibold text-gray-800 text-3xl mt-3">
            Analytics that feels like it's from the future
          </h1>
          <p className="font-normal text-gray-500 text-center text-base mt-3">
            Powerful, self-serve product and growth analytics to help you
            convert, engage, and retain more users. Trusted by over 4,000
            startups.
          </p>
        </div>
      </div>
      <div className="w-full flex justify-center">
        <div className=" grid grid-cols-3 gap-10 mb-12 text-center  pt-12 max-width-[800px]">
          <div className="max-w-[384px] max-h-[178px] ">
            <MailOutlineIcon />
            <h3 className="font-medium text-[20px] text-gray-800">
              Share team inboxes
            </h3>
            <p className="font-normal text-gray-600 text-[16px]">
              Whether you have a team of 2 or 200, our shared team inboxes keep
              everyone on the same page and in the loop.
            </p>
          </div>
          <div className="max-w-[384px] max-h-[178px]">
            <OfflineBoltIcon />
            <h3 className="text-[20px] font-medium text-gray-800">
              Deliver instant answers
            </h3>
            <p className="font-normal text-gray-600 text-[16px]">
              An all-in-one customer service platform that helps you balance
              everything your customers need to be happy.
            </p>
          </div>
          <div className="max-w-[384px] max-h-[178px]">
            <BarChartIcon />
            <h3 className="text-[20px] font-medium text-gray-800">
              Manage your team with reports
            </h3>
            <p className="font-normal text-gray-600 text-[16px]">
              Measure what matters with Untitled's easy-to-use reports. You can
              filter, export, and drilldown on the data in a couple clicks.
            </p>
          </div>
          <div className="max-w-[384px] max-h-[178px]">
            <TagFacesIcon />
            <h3 className="text-[20px] font-medium text-gray-800">
              Connect with customers
            </h3>
            <p className="font-normal text-gray-600 text-[16px]">
              Solve a problem or close a sale in real-time with chat. If no one
              is available, customers are seamlessly routed to email without
              confusion.
            </p>
          </div>
          <div className="max-w-[384px] max-h-[178px]">
            <AccountTreeIcon />
            <h3 className="text-[20px] font-medium text-gray-800">
              Connect the tools you already use
            </h3>
            <p className="font-normal text-gray-600 text-[16px]">
              Explore 100+ integrations that make your day-to-day workflow more
              efficient and familiar. Plus, our extensive developer tools.{" "}
            </p>
          </div>
          <div className="max-w-[384px] max-h-[178px]">
            <ChatBubbleOutlineIcon />
            <h3 className="text-[20px] font-medium text-gray-800">
              Our people make the difference
            </h3>
            <p className="font-normal text-gray-600 text-[16px]">
              We're an extension of your customer service team, and all of our
              resources are free. Chat to our friendly team 24/7 when you need
              help.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Features;
