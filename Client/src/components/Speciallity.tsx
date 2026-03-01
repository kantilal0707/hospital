import React from "react";
import { specialityData } from "../assets/assets_frontend/assests";
import { Link } from "react-router-dom";
function Speciallity() {
  return (
    <div
      id="speciality"
      className="flex flex-col items-center gap-4 py-16 text-grey-800"
    >
      <h1 className="text-3xl md:text-3xl font-medium">Find by Speciality</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Choose from a wide range of specialities to find the right doctor for
        your needs.
      </p>
      <div className="flex sm:justify-center gap-4 pt-5 w-full overscroll ">
        {specialityData.map((item, index) => (
          <Link
          onClick={()=> scrollTo(0,0)}
            to={`/doctors?speciality=${item.speciality}`}
            key={index}
            className="flex flex-col items-center gap-2 text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500 bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition duration-300"
          >
            <img src={item.image} alt={item.speciality} className="w-16 sm:w-24 mb-2 " />
            <p className="text-sm font-medium">{item.speciality}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Speciallity;
