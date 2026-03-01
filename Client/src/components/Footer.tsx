import React from "react";
import { assets } from "../assets/assets_frontend/assests";

function Footer() {
  return (
    <div className="md:mx-10 ">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* left side */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed
            accusamus quos fugit saepe eius quibusdam corporis. Excepturi libero
            voluptate, cumque quisquam, doloremque, dicta deleniti voluptates
            consequatur dolorem. Voluptas, voluptate!
          </p>
        </div>
        {/* center */}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600 ">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li> Privacy</li>
          </ul>
        </div>
        {/* right side */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600 ">
            <li>Email: contact@hospital.com</li>
            <li>Phone: +1234567890</li>
          </ul>
        </div>
        <div>
          {/* Copyright Text */}
          <hr />
          <p className="py-5 text-sm text-center">
            &copy; 2024 Hospital Management System. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
