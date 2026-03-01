import React from "react";
import { assets } from "../assets/assets_frontend/assests";

function Header() {
  return (
    <div className="flex flex-col md:flex-row flex-wrap items-center rounded-lg  px-6 md:px-10 bg-blue-500 w-full">
      {/* //left side */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto ">
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold md:leading-tight lg:leading-tight">
          Book Appointment <br />
          With Trusted Doctors
        </p>
        <div className="flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light ">
          <img className="w-28" src={assets.group_profiles} alt="image" />
          <p>
            Simply browse through our list of trusted doctors <br className="hidden sm:block" /> book an
            appointment with the one that suits your needs.
          </p>
        </div>
        <a href="#speciality" className="flex items-center gap-3 bg-white px-8 py-3 rounded-full text-blue-500 font-medium hover:bg-gray-200 transition duration-300">
          Book Appointment
          <img src={assets.arrow_icon} alt="arrow" className="w-3" />
        </a>
      </div>
      {/* right side */}
      <div
      className="md:w-1/2 relative">
        <img
          src={assets.header_img}
          alt="image"
          className="w-full h-auto object-cover rounded-lg"
        />
      </div>
    </div>
  );
}

export default Header;
