import React from "react";
import { FaCarSide, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { FiPhoneCall, FiMail, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-[#0C2B4E] text-white px-10 md:px-20 py-14 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 text-xl font-semibold mb-3">
            <FaCarSide className="text-[#DB8820] text-2xl" />
            Go Car Clean
          </div>
          <p className="text-gray-300 leading-relaxed mb-4">
            Professional doorstep car cleaning and detailing services.
            We bring the car wash to you!
          </p>

          <div className="flex gap-4 text-xl">
            <FaFacebookF className="hover:text-[#DB8820] cursor-pointer" />
            <FaTwitter className="hover:text-[#DB8820] cursor-pointer" />
            <FaInstagram className="hover:text-[#DB8820] cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-[#DB8820] cursor-pointer"> <a href="#home"> Home</a></li>
            <li className="hover:text-[#DB8820] cursor-pointer"> <a href="#services"> Services</a> </li>
            <li className="hover:text-[#DB8820] cursor-pointer"> <a href="#vehiclecategories">  Categories</a></li>
            <li className="hover:text-[#DB8820] cursor-pointer"> <a href="#blogs">Blog</a> </li>
            <li className="hover:text-[#DB8820] cursor-pointer"> <a href="#contact"> Contact</a> </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Our Services</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-[#DB8820] cursor-pointer">Foam Wash</li>
            <li className="hover:text-[#DB8820] cursor-pointer">Touchless Wash</li>
            <li className="hover:text-[#DB8820] cursor-pointer">Shampoo Wash</li>
            <li className="hover:text-[#DB8820] cursor-pointer">Vans Repair & Wash</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Contact Us</h3>

          <div className="flex items-center gap-3 mb-3 text-gray-300">
            <FiPhoneCall className="text-xl text-[#DB8820]" />
            +91 123455 67891
          </div>

          <div className="flex items-center gap-3 mb-3 text-gray-300">
            <FiMail className="text-xl text-[#DB8820]" />
            info@gocarclean.com
          </div>

          <div className="flex items-center gap-3 text-gray-300">
            <FiMapPin className="text-xl text-[#DB8820]" />
            Your City, India
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
        <p>© 2024 Go Car Clean. All rights reserved.</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-[#DB8820] cursor-pointer">Privacy Policy</span>
          <span className="hover:text-[#DB8820] cursor-pointer">Terms of Service</span>
          <span className="hover:text-[#DB8820] cursor-pointer">Legal</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
