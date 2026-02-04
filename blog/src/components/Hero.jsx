import React from "react";

function Hero() {
  return (
    <div className="bg-black flex flex-col items-center text-white py-20 space-y-20">
      <h1 className="text-5xl text-center">
        Say hello to the new Authentic.{" "}
        <span className="text-3xl block text-slate-400">Inspired by the best of Code Supply Co.</span>
      </h1>
      <div>        
        <img src="./images/hero_logo.png" alt="Hero Logo"/>
      </div>
    </div>
  );
}

export default Hero;
