import React from "react";
import { assets } from "../assets/assets_frontend/assests";
import { useNavigate } from "react-router-dom";
function Banner() {
  const navigate = useNavigate();
  return (
    <div className="flex  bg-blue-500 rounded-lg px-6 sm:px-10 md:px-14 my-20 md:mx-10">
      {/* left side */}
      <div className="flex-1 py-8 sm: py-10 md:py-16  lg:py-24 lg:pl-5">
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white">
          <p>Book Appointment</p>
          <p className="mt-4"> With 100+ Trusted Doctors</p>
        </div>
        <button
          className="mt-10 bg-white text-blue-500 px-12 py-3 rounded-full font-medium hover:bg-blue-600 transition-colors duration-300"
          onClick={() => navigate("/login")}
        >
          Create Account
        </button>
      </div>
      {/* rightside */}
      <div className="hidden md:block md:w-1/2 lg:w-[370px] relative">
        <img
          src={assets.appointment_img}
          alt="Banner"
          className="w-full absolute bottom-0 right-0 max-w-md"
        />
      </div>
    </div>
  );
}

export default Banner;
