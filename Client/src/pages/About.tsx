import React from "react";
import { assets } from "../assets/assets_frontend/assests";

function About() {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500 ">
        <p>
          ABOUT <span className="text-gray-700 font-medium">US</span>
        </p>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img
          className="w-full md:max-w-[360px]"
          src={assets.about_image}
          alt=""
        />
        <div className="flex  flex-col items-start justify-center gap-6 md:w-2/4 text-sm text-gray-600">
          <p>
            Welcome to Prescripto, your trusted partner in managing your
            healthcare needs conveniently and efficiently. At Prescripto, we
            understand the challenges individuals face when it comes to
            scheduling doctor appointments and managing their health records.
          </p>
          <p>
          
            Prescripto is committed to excellence in healthcare technology. We
            continuously strive to enhance our platform, integrating the latest
            advancements to improve user experience and deliver superior
            service. Whether you're booking your first appointment or managing
            ongoing care, Prescripto is here to support you every step of the
            way.
          </p>
          <b className="text-gray-800"> Our Vision</b>
          <p>
            
            Our vision at Prescripto is to create a seamless healthcare
            experience for every user. We aim to bridge the gap between patients
            and healthcare providers, making it easier for you to access the
            care you need, when you need it.
          </p>
        </div>
      </div>
      <div className="text-xl my-4">
        <p>
          WHY <span className="text-gray-700 font-semibold">CHOOSE US</span>
        </p>
      </div>
      <div className="flex flex-col md:flex-row mb-20">
        <div className="border items-start px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[-15px] hover:bg-blue-400 tex-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Efficiency:</b>
          <p>
            Our platform streamlines the process of booking appointments and
            managing health records, saving you time and effort.
          </p>
        </div>
        <div className="border items-start px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[-15px] hover:bg-blue-400 tex-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b> Convenience:</b>
          <p>
            Access healthcare services from the comfort of your home with our
            user-friendly interface and 24/7 availability.
          </p>
        </div>
        <div className="border px-10  items-start md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[-15px] hover:bg-blue-400 tex-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b> Personalization:</b>
          <p className="items-start">
            Our platform is designed to adapt to your specific needs, providing
            a tailored healthcare experience that evolves with you.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
