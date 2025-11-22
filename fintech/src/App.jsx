import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Proof from "./components/Proof";
import Features from "./components/Features";
import Quote from "./components/Quote";
import Featuresbottom from "./components/Featuresbottom";
import Metric from "./components/Metric";
import Cta from "./components/Cta";
import Footertop from "./components/Footertop";

const App = () => {
  return (
    <div className="bg-white">
      <Navbar />
      <Hero />
      <Proof />
      <Features />
      <Quote />
      <Featuresbottom />
      <Metric />
      <Cta />
      <Footertop />
    </div>
  );
};

export default App;
