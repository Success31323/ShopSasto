import React from "react";
import Link from "next/link";
import Image from "next/image";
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
          {/* Repeat similar blocks for the remaining columns */}
        </div>

        {/* Middle Columns: Contact, Links, Newsletter */}
        <div className="flex flex-col lg:flex-row justify-between py-8 gap-6">
          <div className="lg:w-[25%] flex flex-col gap-3 lg:border-r border-gray-300 pr-4">
            <h3 className="text-[20px] font-[700] text-gray-800">Contact Us</h3>
            <p className="text-[14px] text-gray-600">
              BoroBazar Store, Main Market Road
            </p>
            <Link
              href="mailto:support@borobazar.com"
              className="text-[15px] font-[600] text-gray-700 hover:text-primary transition"
            >
              support@borobazar.com
            </Link>
            <span className="text-[20px] font-[700] text-primary">
              +91 98765 83210
            </span>

            <div className="flex items-center gap-3 mt-2">
              <IoChatbubblesOutline className="text-[40px] text-primary" />
              <span className="text-[16px] font-[600] text-gray-700 leading-snug">
                Online Chat
                <br />
                <small className="font-normal text-gray-600">Get Expert Help</small>
              </span>
            </div>
          </div>

          <div className="lg:w-[35%] flex justify-between gap-6 px-0 lg:px-6">
            <div>
              <h3 className="text-[16px] font-[600] text-gray-800">Products</h3>
              <ul className="mt-4 flex flex-col gap-2 list-none">
                <li>
                  <Link href="/" className="text-[15px] font-[600] text-gray-600 hover:text-primary transition">
                    Prices Drop
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-[15px] font-[600] text-gray-600 hover:text-primary transition">
                    New Products
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-[15px] font-[600] text-gray-600 hover:text-primary transition">
                    Best Sales
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[16px] font-[600] text-gray-800">Our Company</h3>
              <ul className="mt-4 flex flex-col gap-2 list-none">
                <li>
                  <Link href="/" className="text-[15px] font-[600] text-gray-600 hover:text-primary transition">
                    Delivery
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-[15px] font-[600] text-gray-600 hover:text-primary transition">
                    Legal Notice
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-[15px] font-[600] text-gray-600 hover:text-primary transition">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:w-[40%] lg:pl-6">
            <h3 className="text-[16px] font-[600] text-gray-800">
              Subscribe to Newsletter
            </h3>
            <p className="text-[14px] text-gray-600 mt-2">
              Subscribe to our latest newsletter to get news about special discounts.
            </p>
            <form className="mt-4 flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your Email Address"
                className="w-full h-[45px] bg-white border border-gray-300 rounded-lg px-4 outline-none"
              />
              <div>
                <button
                  type="submit"
                  className="btn-g px-5 py-2 rounded-md font-[600] cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
            </form>
            </div>
        </div>
      </div>

      <div className="border-t border-gray-300 py-3 bg-white">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="w-[35px] h-[35px] rounded-full bg-white border border-gray-200 flex items-center justify-center group hover:bg-primary transition">
              <FaFacebookF size={16} className="text-gray-600 group-hover:text-white transition" />
            </Link>

            <Link
              href="/"
              className="w-[35px] h-[35px] rounded-full bg-white border border-gray-200 flex items-center justify-center group hover:bg-primary transition">
              <FaYoutube size={16} className="text-gray-600 group-hover:text-white transition" />
            </Link>

            <Link
              href="/"
              className="w-[35px] h-[35px] rounded-full bg-white border border-gray-200 flex items-center justify-center group hover:bg-primary transition">
              <FaInstagram size={16} className="text-gray-600 group-hover:text-white transition" />
            </Link>
          </div>

          <p className="text-[14px] text-gray-600 text-center">
            &copy; Ecommerce Template. All rights reserved.
          </p>

          <div className="flex items-center gap-1">
            <Image src="/visa.png" alt="visa" width={40} height={24} className="h-auto" />
            <Image src="/mastercard.png" alt="mastercard" width={40} height={24} className="h-auto" />
            <Image src="/Esewa.png" alt="mastercard" width={40} height={24} className="h-auto" />
            
          </div>

         </div>
         </div>
      

          {/* Payment here */}

    </footer>
  );
};

export default Footer;