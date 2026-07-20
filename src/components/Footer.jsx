import { Mail, MapPin, Phone } from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaTwitter,
    FaGoogle,
} from "react-icons/fa";

import logo from "../assets/jalKartLogo.svg";
import water1 from "../assets/water1.svg";
import water2 from "../assets/water2.svg";
import water3 from "../assets/water3.svg";

const Footer = () => {
    return (
        <footer className="relative mt-24">
            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-6">
                <div className="md:grid gap-20 px-2 flex justify-center items-center md:items-start md:justify-start sm:px-10 py-14 md:grid-cols-[2fr_.5fr_.5fr]">
                    {/* Left */}
                    <div>
                        <img src={logo} alt="Jalkart Logo" className="w-52" />

                        <div className="mt-8 space-y-4 text-[#474747]">
                            <div className="flex items-center gap-3">
                                <Mail size={18} />
                                <span>officialjalkart@gmail.com</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <MapPin size={18} />
                                <span>Janakpuri East, Delhi, India</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone size={18} />
                                <span>+91 9999888844</span>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            {[
                                FaGoogle,
                                FaFacebookF,
                                FaInstagram,
                                FaLinkedinIn,
                                FaTwitter,
                            ].map((Icon, index) => (
                                <button
                                    key={index}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 transition-all duration-300 hover:bg-[#163A99] hover:text-white"
                                >
                                    <Icon size={16} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Menu */}
                    <div className="hidden md:block">
                        <h3 className="font-semibold text-lg">Menu</h3>

                        <ul className="mt-6 space-y-4 text-[#555]">
                            <li className="cursor-pointer hover:text-[#163A99]">Home</li>
                            <li className="cursor-pointer hover:text-[#163A99]">Why Us</li>
                            <li className="cursor-pointer hover:text-[#163A99]">Product</li>
                            <li className="cursor-pointer hover:text-[#163A99]">Partner</li>
                            <li className="cursor-pointer hover:text-[#163A99]">Contact</li>
                        </ul>
                    </div>

                    {/* Follow */}
                    <div className="hidden md:block">
                        <h3 className="font-semibold text-lg">Follow us</h3>

                        <ul className="mt-6 space-y-4 text-[#555]">
                            <li className="cursor-pointer hover:text-[#163A99]">
                                Facebook
                            </li>
                            <li className="cursor-pointer hover:text-[#163A99]">
                                LinkedIn
                            </li>
                            <li className="cursor-pointer hover:text-[#163A99]">
                                Instagram
                            </li>
                            <li className="cursor-pointer hover:text-[#163A99]">
                                Telegram
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Wave Section */}
            <div className="relative mt-12 md:mt-36">
                {/* Wave Layers */}
                <img
                    src={water1}
                    alt=""
                    className="hidden md:block absolute bottom-0 left-0 w-full"
                />

                <img
                    src={water2}
                    alt=""
                    className="hidden md:block absolute bottom-0 left-0 w-full"
                />

                <img
                    src={water3}
                    alt=""
                    className="hidden md:block absolute bottom-0 left-0 w-full"
                />

                {/* Footer Bottom */}
                <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-end gap-3 px-6 pb-6 text-sm md:text-white md:flex-row md:justify-between">
                    <p>© 2026 Jalkart. All Rights Reserved.</p>

                    <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8">
                        <a href="#" className="hover:underline">
                            Privacy Policy
                        </a>

                        <a href="#" className="hover:underline">
                            Terms Of Services
                        </a>

                        <a href="#" className="hover:underline">
                            Cookies Settings
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;