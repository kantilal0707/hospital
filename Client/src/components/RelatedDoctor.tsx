import React, { useContext, useEffect, useState } from 'react'
import { appContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const RelatedDoctor = ({ docId, speciality }) => {
    const {doctors } = useContext(appContext);
    const navigate = useNavigate();
    const [realDoc,setRealDoc] = useState([]);
    useEffect(() => {
        if(doctors.lenght>0  && speciality){
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId);
            setRealDoc(doctorsData);
        }
        
    }, [docId, doctors ,speciality])
  return (
    <div className="py-16 px-4 md:px-8">
      <h1 className="text-3xl md:text-4xl font-medium text-center mb-4">
        Top Doctors to Book
      </h1>
      <p className="text-center text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
        Book an appointment with our top doctors and experience exceptional
        healthcare services.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
        {realDoc.slice(0, 10).map((item, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              scrollTo(0, 0);
            }}
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden  cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4  items-start justify-start gap-2">
              <div className="flex items-center gap-2 ml-4">
                <p className="w-2 h-2 bg-green-500 rounded-full "></p>
                <p className="text-green-500 font-medium">Available</p>
              </div>
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-600 ">{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          navigate("/doctors");
          scrollTo(0, 0);
        }}
        className="mt-10 bg-blue-500 text-white px-12 py-3 rounded-full font-medium hover:bg-blue-600 transition-colors duration-300"
      >
        More Doctors
      </button>
    </div>
  )
}

export default RelatedDoctor
