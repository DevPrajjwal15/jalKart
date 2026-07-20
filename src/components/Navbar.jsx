import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
    { name: "Home", href: "#" },
    { name: "Why Us", href: "#why-us" },
    { name: "Product", href: "#product" },
    { name: "Partner", href: "#partner" },
    { name: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <a href="#">
                    <img
                        src="../src/assets/jalKartLogo.svg"
                        alt="Jalkart Logo"
                        className="hidden md:block h-10 w-auto"
                    />
                    
                    {/* MobLogo */}
                    <img
                        src="../src/assets/mobLogo.svg"
                        alt="Jalkart Logo"
                        className="md:hidden h-10 w-auto absolute left-6 top-4"
                    />
                </a>

               

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-10 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-700 transition hover:text-[#1A4DB3]"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Call Button */}
                <a
                    href="tel:+919999999999"
                    className="hidden items-center gap-2 rounded-full bg-[#123A9A] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0f3184] md:flex"
                >
                    <Phone size={16} />
                    Call Now
                </a>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <nav className="border-t bg-white md:hidden">
                    <div className="flex flex-col px-6 py-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="py-3 text-gray-700"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href="tel:+919999999999"
                            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#123A9A] py-3 font-medium text-white"
                        >
                            <Phone size={16} />
                            Call Now
                        </a>
                    </div>
                </nav>
            )}
        </header>
    );
};

export default Navbar;