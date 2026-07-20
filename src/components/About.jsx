import imageGroup from "../assets/aboutImages.svg";
import grid from "../assets/grid.svg";
import dots from "../assets/waterDots.svg";
import deliveryMan from "../assets/deliveryMan.svg";

import pureWater from "../assets/pureWater.svg";
import delivery from "../assets/delivery.svg";
import trusted from "../assets/trusted.svg";
import { CircleAlert } from "lucide-react";

const features = [
    {
        icon: pureWater,
        title: "Pure Water",
    },
    {
        icon: delivery,
        title: "On Time Delivery",
    },
    {
        icon: trusted,
        title: "Trusted & Safe",
    },
];

const AboutUs = () => {
    return (
        <section className="relative overflow-hidden py-24">
            {/* Decorative Background */}
            <img
                src={grid}
                alt=""
                className="absolute left-0 top-0"
            />

            <img
                src={dots}
                alt=""
                className="absolute right-0 top-0 w-60"
            />

            {/* Delivery Man */}
            <img
                src={deliveryMan}
                alt=""
                className="absolute bottom-0 right-0 hidden lg:block "
            />

            <div className="relative z-10 mx-auto grid grid-cols-3 gap-10 items-center px-10 lg:flex-row">
                {/* Left Image */}
                <div className="col-span-1">
                    <img
                        src={imageGroup}
                        alt="About Jalkart"
                        className="mx-auto w-full max-w-sm"
                    />
                </div>

                {/* Right Content */}
                <div className="col-span-2">
                    <div className="mb-4 flex items-center gap-2">
                        <CircleAlert className="text-lime-500" />

                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
                            ABOUT US
                        </p>
                    </div>

                    <h2 className="text-4xl font-semibold leading-tight lg:text-5xl">
                        Jalkart Delivers{" "}
                        <span className="text-[#012788]">Pure Water</span>{" "}at
                        <br />
                        your <span className="text-[#80D41C]">doorstep</span>
                    </h2>

                    <p className="mt-6 max-w-lg text-gray-600 leading-7">
                        Experience reliable water delivery with premium quality,
                        fast service, and trusted solutions tailored for your home
                        and business.
                    </p>

                    <div className="mt-10 grid gap-5 sm:grid-cols-3 pr-32">
                        {features.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl flex items-center gap-4 border border-gray-100 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <img
                                    src={item.icon}
                                    alt={item.title}
                                    className="h-10 w-10"
                                />

                                <h3 className="font-semibold text-gray-800">
                                    {item.title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;