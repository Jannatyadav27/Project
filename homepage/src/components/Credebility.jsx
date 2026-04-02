import React from "react";

export default function Credebility() {
  return (
    <section className="bg-white pt-8 pb-96 relative">
      <div className="text-center">
        <div>
          <h2 className="text-center text-6xl font-extrabold">
            Generate your Credibility Score Now!
          </h2>
        </div>
        <div className="bg-black text-4xl font-extrabold text-white py-4 my-4">
          <h3 className="text-center">
            We Promise: Your Professional Potential Unlocked in One Click
          </h3>
        </div>
        <div>
          <h4 className="text-center text-2xl font-extrabold">
            Your Credibility. Your Potential. Your Future. Simplified.
          </h4>
        </div>
        <div className="my-8">
          <button className="bg-yellow-500 font-bold border-2 border-black py-2 px-4 rounded shadow-2xl">
            Dream Button
          </button>
        </div>
      </div>

      <div className="flex items-end justify-center absolute -bottom-40 left-1/2 -translate-x-1/3 z-10">
        <img src="/person_1.png" alt="person-1" className="h-[450px]" />
        <img src="/person_2.png" alt="person-2" className="h-[550px] -ml-64 -mr-56" />
        <img src="/person_3.png" alt="person-3" className="h-[650px] -ml-10" />
      </div>
    </section>
  );
}
