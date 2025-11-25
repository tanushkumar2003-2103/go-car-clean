import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home"); // ACTIVE LINK STATE

  return (
    <>
      {/* MAIN NAVBAR */}
      <nav className="sticky top-0 left-0 w-full z-50 bg-[#0C2B4E] text-white px-10 py-4 flex justify-between items-center shadow-lg">
        
        {/* Logo */}
        <div className="flex items-center">
          <div className="w-15 h-15 rounded-[8px] border-2 border-[#DB8820] flex justify-center items-center shadow-[0_0_15px_#DB8820] animate-pulse">
            <img
              className="rounded-[8px]"
              src="https://gocarclean.vercel.app/logo.jpg"
              alt="logo"
            />
          </div>
          <a href="/"> <span className="ml-3 text-xl font-bold">
            Go Car <span className="text-[#DB8820]">Clean</span>
          </span>
          </a>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 font-medium">
          {[
            { id: "home", label: "Home", href: "#home" },
            { id: "services", label: "Services", href: "#services" },
            { id: "vehiclecategories", label: "Categories", href: "#vehiclecategories" },
            { id: "blogs", label: "Blogs", href: "#blogs" },
            { id: "contact", label: "Contact", href: "#contact" },
            { id: "legal", label: "Legal", href: "#legal" },
          ].map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.id)}
                className={`pb-1 transition duration-300 ${
                  activeLink === link.id
                    ? "border-b-2 border-[#DB8820] text-[#DB8820]"
                    : "hover:text-[#DB8820]"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-3xl cursor-pointer"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </div>
      </nav>

      {/* MOBILE SLIDE MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-[70%] sm:w-[50%] bg-[#0C2B4E] text-white z-[100] transform 
        ${menuOpen ? "translate-x-0" : "translate-x-full"} 
        transition-transform duration-300 shadow-xl px-6 py-6`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center">
            <img
              src="https://gocarclean.vercel.app/logo.jpg"
              alt="logo"
              className="w-12 h-12 rounded-lg border-2 border-[#DB8820] shadow-[0_0_15px_#DB8820] animate-pulse"
            />
            <span className="ml-3 text-xl font-bold">
              Go Car <span className="text-[#DB8820]">Clean</span>
            </span>
          </div>

          <span
            className="text-3xl cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </span>
        </div>

        {/* Mobile Navigation Links */}
        <ul className="flex flex-col gap-6 text-lg">
          {[
            { id: "home", label: "Home", href: "#home" },
            { id: "vehiclecategories", label: "Categories", href: "#vehiclecategories" },
            { id: "services", label: "Services", href: "#services" },
            { id: "blogs", label: "Blogs", href: "#blogs" },
            { id: "contact", label: "Contact", href: "#contact" },
            { id: "legal", label: "Legal", href: "#legal" },
          ].map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                onClick={() => {
                  setActiveLink(link.id);
                  setMenuOpen(false);
                }}
                className={`pb-1 transition duration-300 ${
                  activeLink === link.id
                    ? "border-b-2 border-[#DB8820] text-[#DB8820]"
                    : "hover:text-[#DB8820]"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* DARK OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[90]"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navbar;
