import React from "react";
import Imagei from "/src/assets/Imagei.png";

const Metric = () => {
  return (
    <div>
      <div className="flex justify-start pl-12 pb-8 max-w-[750px] flex-col gap-4 text-left pt-12 ">
        <h4 className="font-medium text-[16px] text-[#6941C6] ">Features</h4>
        <h1 className="font-medium text-gray-900 text-2xl">
          Cutting-edge features for advanced analytics
        </h1>
        <p className="text-gray-500 text-base w-full mx-auto ">
          Powerful, self-serve product and growth analytics to help you convert,
          engage, and retain more users. Trusted by over 4,000 startups.
        </p>
      </div>
      <div className="w-full py-16 px-4">
        <div className="grid grid-cols-2 mx-auto max-w-6xl gap-0">
          <div className="flex items-center justify-center">
            <div className="grid grid-cols-2 gap-y-10 gap-x-16 px-6">
              <div>
                <h1 className="text-4xl sm:text-5xl font-semibold text-[#7F56D9]">
                  4,000+
                </h1>
                <h4 className="text-[18px] font-medium text-gray-900">
                  Global customers
                </h4>
                <p>We've helped over 4,000 amazing global companies.</p>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-semibold text-[#7F56D9]">
                  600%
                </h1>
                <h4 className="text-[18px] font-medium text-gray-900 ">
                  Return on investment
                </h4>
                <p>Our customers have reported an average of ~600% ROI.</p>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-semibold text-[#7F56D9]">
                  10k
                </h1>
                <h4 className="text-[18px] font-medium text-gray-900">
                  Global downloads
                </h4>
                <p>Our app has been downloaded over 10k times.</p>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-semibold text-[#7F56D9]">
                  200+
                </h1>
                <h4 className="text-[18px] font-medium text-gray-900">
                  5-star reviews
                </h4>
                <p>We're proud of our 5-star rating with over 200 reviews.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src={Imagei}
              className="h-full w-full object-cover max-w-[560px] max-h-[560px]"
              alt="image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Metric;
