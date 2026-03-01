import React from "react";
import { assets } from "../assets/assets_frontend/assests";
function Contact() {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500 ">
        <p>
          CONTACT <span className="text-gray-700 font-medium">US</span>
        </p>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-12 mb-28 text-sm">
        <img
          className="w-full md:max-w-[360px]"
          src={assets.contact_image}
          alt=""
        />
        <div className="flex  flex-col justify-center  items-start gap-6 md:w-2/4 text-sm text-gray-600">
          <p className="font-semibold text-lg text-gray-600">OUR OFFICE</p>
          <p>
            00000 Willms Station Suite 000, Washington, USA Tel: (000) 000-0000
          </p>
          <p>Tel: (000) 000-0000 Email: greatstackdev@gmail.com</p>
          <p className="font-semibold text-lg text-gray-600">
            CAREERS AT PRESCRIPTO
          </p>
          <p> Learn more about our teams and job openings.</p>
          <button
          
          className=" text-gray-600  border border-black px-8 py-4 text-sm  hover:bg-black text-white  duration-500"
        >
          Explore Jobs
        </button>
        </div>
        
      </div>
    </div>
  );
}

export default Contact;
