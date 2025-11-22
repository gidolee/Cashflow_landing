import React from "react";

const Cta = () => {
  return (
    <div className="bg-gray-50 pt-12 w-full pb-12 flex text-center justify-center gap-4">
      <div className="flex max-w-[600px] items-center flex-col mx-auto">
        <h4 className="font-semibold text-3xl text-gray-900">
          Start your free trial
        </h4>
        <p className="font-normal text-gray-500 text-center text-base mt-3">
          Join over 4,000+ startups already growing with Untitled.
        </p>
        <div className="pt-4mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center pt-6">
          <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-base font-semibold text-slate-900 shadow-sm hover:bg-slate-50 ">
            Learn more
          </button>
          <button className="inline-flex items-center justify-center rounded-xl bg-purple-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-purple-700">
            Get started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cta;
