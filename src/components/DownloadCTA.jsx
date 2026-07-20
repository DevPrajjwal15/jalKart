import { CircleCheck } from "lucide-react";

import whiteLogo from "../assets/jalKartWhiteLogo.svg";
import phone from "../assets/phone.svg";
import woman from "../assets/women.svg";

const DownloadCTA = () => {
  return (
    <section className="mt-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[#163A99]">

          {/* Decorative circles */}
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-white/10"></div>
          <div className="absolute left-72 -bottom-36 h-80 w-80 rounded-full bg-white/15"></div>
          <div className="absolute top-0 left-1/2 h-20 w-20 rounded-full bg-white/10"></div>

          <div className="grid min-h-[285px] items-center lg:grid-cols-3">

            {/* Left */}
            <div className="z-10 flex flex-col items-start px-10">

              <img
                src={whiteLogo}
                alt=""
                className="w-36"
              />

              <h2 className="mt-8 text-3xl font-semibold text-white leading-tight">
                PURE WATER AT
                <br />
                YOUR DOORSTEP
              </h2>

              <button className="mt-8 flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-[#163A99] transition hover:scale-105">
                <CircleCheck size={18} />
                Get Our Monthly Plan
              </button>

            </div>

            {/* Phone */}
            <div className="relative flex justify-center">

              <img
                src={phone}
                alt=""
                className="relative z-20 h-[340px]"
              />

            </div>

            {/* Woman */}
            <div className="flex justify-center lg:justify-end">

              <img
                src={woman}
                alt=""
                className="relative z-20 h-[260px]"
              />

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTA;