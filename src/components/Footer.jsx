import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaShippingFast, FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import { IoChatbubblesOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-gray-100 pt-6 pb-0 border-t border-gray-200">
      <div className="container">
        {/* Top Feature Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-6 border-b border-gray-300">
          <div className="flex items-center gap-3 group">
            <FaShippingFast className="text-[40px] text-gray-700 transition duration-300 group-hover:text-primary group-hover:-translate-y-1" />
            <div>
              <h4 className="text-[15px] font-[600] text-gray-800">Free Shipping</h4>
              <p className="text-[13px] text-gray-600">For all orders over $100</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;