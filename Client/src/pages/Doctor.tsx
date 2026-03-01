import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { appContext } from "../context/AppContext";

function Doctor() {
  const { speciality } = useParams();
  const [filterDcotors, setFilterDoctors] = useState([]);
  const [filterShow, setFilterShow] = useState();
  const { doctors } = useContext(appContext);
  const navigate = useNavigate();
  const applyFilter = () => {
    if (speciality) {
      setFilterDoctors(
        doctors.filter((doctor) => doctor.speciality === speciality),
      );
    } else {
      setFilterDoctors(doctors);
    }
  };
  useEffect(() => {
    applyFilter();
  }, [speciality, doctors]);
  console.log(filterDcotors);
  return (
    <div>
      <p className=" items-start text-gray-600">
        {" "}
        Browse through the doctors specialist.
      </p>
      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        <button
          className={`py-1 px-3 rounded text-sm transition-all sm:hidden ${filterShow ? "bg-blue-400 text-white" : " "}`}
          onClick={() => setFilterShow((prev) => !prev)}
        >Filter</button>
        <div className={` flex flex-col gap-4 text-sm bg-gray-100 ${filterShow ?'flex': 'hidden sm:flex'}`} >
          <p
            onClick={() =>
              speciality === "General physician"
                ? navigate("/doctor")
                : navigate("/doctor/General physician")
            }
            className={`w-[104vw] sm:w-auto pl-3 pr-1.5 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "General physician" ? "bg-indigo-200" : "bg-transparent"}`}
          >
            General physician
          </p>
          <p
            onClick={() =>
              speciality === "Gynecologist"
                ? navigate("/doctor")
                : navigate("/doctor/Gynecologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 pr-1.5 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Gynecologist" ? "bg-indigo-200" : "bg-transparent"}`}
          >
            Gynecologist
          </p>
          <p
            onClick={() =>
              speciality === "Dermatologist"
                ? navigate("/doctor")
                : navigate("/doctor/Dermatologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 pr-1.5 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Dermatologist" ? "bg-indigo-200" : "bg-transparent"}`}
          >
            Dermatologist
          </p>
          <p
            onClick={() =>
              speciality === "Pediatrician"
                ? navigate("/doctor")
                : navigate("/doctor/Pediatrician")
            }
            className={`w-[94vw] sm:w-auto pl-3 pr-1.5 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Pediatrician" ? "bg-indigo-200" : "bg-transparent"}`}
          >
            Pediatricians
          </p>
          <p
            onClick={() =>
              speciality === "Neurologist"
                ? navigate("/doctor")
                : navigate("/doctor/Neurologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 pr-1.5 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Neurologist" ? "bg-indigo-200" : "bg-transparent"}`}
          >
            Neurologist
          </p>
          <p
            onClick={() =>
              speciality === "Gastrenologist"
                ? navigate("/doctor")
                : navigate("/doctor/Gastrenologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 pr-1.5 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Gastrenologist" ? "bg-indigo-200" : "bg-transparent"}`}
          >
            Gastrenologist
          </p>
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {doctors.slice(0, 10).map((doctor, index) => (
            <div
              onClick={() => navigate(`/appointment/${doctor._id}`)}
              key={index}
              className={`bg-white rounded-lg shadow-md overflow-hidden  cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500 ${speciality === "Pediatrician" ? "bg-indigo-200" : "bg-transparent"}`}
            >
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4  items-start justify-start gap-2">
                <div className="flex items-center gap-2 ml-4">
                  <p className="w-2 h-2 bg-green-500 rounded-full "></p>
                  <p className="text-green-500 font-medium">Available</p>
                </div>
                <h2 className="text-lg font-semibold">{doctor.name}</h2>
                <p className="text-sm text-gray-600 ">{doctor.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Doctor;
