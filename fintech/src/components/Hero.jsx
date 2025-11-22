import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import Heroimg from "/src/assets/Heroimg.png";
import Content from "/src/assets/Content.png";

const Hero = () => {
  return (
    <div className="mx-auto w-full px-4 pt-12">
      <div className="mb-6 flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 shadow-sm">
          <span className="rounded-full bg-white px-2 py-0.5 text-[14px] font-medium text-purple-600">
            New feature
          </span>
          <button className="inline-flex items-center gap-1 text-[14px]">
            <span>Check out the team dashboard</span>
            <span className="">
              <ArrowForwardIcon />
            </span>
          </button>
        </div>
      </div>
      <div className="text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-slate-900">
          Beautiful analytics to grow smarter
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-500 ">
          Powerful, self-serve product and growth analytics to help you convert,
          engage, and retain more users. Trusted by over 4,000 startups.
        </p>
      </div>
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-base font-semibold text-slate-900 shadow-sm hover:bg-slate-50">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-[10px]">
            <PlayCircleOutlineIcon />
          </span>
          Demo
        </button>
        <button className="inline-flex items-center justify-center rounded-xl bg-purple-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-purple-700">
          Sign up
        </button>
      </div>
      <section className="mt-14 flex justify-center">
        <img src={Content} alt="Hero image" />
      </section>
    </div>
  );
};

export default Hero;
