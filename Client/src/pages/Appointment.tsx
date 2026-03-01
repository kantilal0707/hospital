import React, {  useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { appContext } from "../context/AppContext";
import currencySymbol from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assests";
import RelatedDoctor from "../components/relatedDoctor";

function Appointment() {
  const { docId } = useParams();
  const { doctors } = useContext(appContext);
  const [docInfo, setDocInfo] = useState(null);
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const [docSlot, setDocSlot] = useState([]);
  const [slotIndex, setSlotIndex] = useState();
  const [slotTime, setSlotTime] = useState("");

  const fetchDoctor = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo);
  };
  const getAavailableSlots = async () => {
    setDocSlot([]);
    //getting the current date and next 7 days
    let today = new Date();
    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + 1);
      endTime.setHours(21, 0, 0, 0);
      //setting hours
      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() + 10 ? currentDate.getHours() + 10 : 0,
          0,
          0,
          0,
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }
      let timeslots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        // add slots to array
        timeslots.push({
          datetime: new Date(currentDate),
          time: formattedTime,
        });
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlot((prev) => [...prev, timeslots]);
    }
  };

  useEffect(() => {
    fetchDoctor();
  }, [doctors, docId]);
  useEffect(() => {
    getAavailableSlots();
  }, [docInfo]);
  useEffect(() => {
    console.log(docSlot);
  }, [docSlot]);
  console.log(docInfo);
  console.log(slotTime);
  return (
    docInfo && (
      <div>
        {/* doctor details */}
        <div className="flex flex-col sm:flex-row  gap-4">
          <div>
            <img
              className="w-full bg-indigo-400 sm:max-w-72 rounded-lg"
              src={docInfo?.image}
              alt={docInfo?.name}
            />
          </div>
          <div className="flex-1 border border-gray-400  rounded-lg p-8 py-7 bg-white mx-2">
            <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
              {docInfo?.name}{" "}
              <img className=" w-5" src={assets.verified_icon} />
            </p>
            <div className="flex items-center gap-2 text-sm mt-1  text-gray-600">
              <p>
                {" "}
                {docInfo?.degree} -{docInfo?.speciality}
              </p>
              <button className="py-0.5 px-2 border text-xs rounded-full">
                {docInfo?.experience}{" "}
              </button>
            </div>
            {/* doctor about */}
            <div>
              <p className="flex items-center gap-1 text-sm font-medium text-gray-900 mt-3">
                About <img src={assets.info_icon} alt="" />
              </p>
              <p className="text-sm text-gray-500  max-w-[700px] mt-1">
                {docInfo?.about}
              </p>
            </div>
            <p className="flex items-center gap-1 text-sm font-medium text-gray-900 mt-3">
              Appointment fee:{" "}
              <span className="text-gray-600">
                {" "}
                {currencySymbol}
                {docInfo?.fees}
              </span>
            </p>
          </div>
        </div>
        {/* booking slots */}
        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
          <p> Booking slots</p>
          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {docSlot.length &&
              docSlot.map((item, index) => (
                <div
                  key={index}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-700 "}  border border-gray-400`}
                  onClick={() => setSlotIndex(index)}
                >
                  <p className="text-sm font-medium text-gray-700">
                    {item[0] && daysOfWeek[item[0].datetime.getDay()]}
                  </p>
                  <p>{item[0] && item[0].datetime.getDate()}</p>
                </div>
              ))}
          </div>
          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {docSlot.length &&
              docSlot[slotIndex] &&
              docSlot[slotIndex].map((item, index) => (
                <p
                  key={index}
                  className={`text-sm font-light flex-shrink-0 px-5 py-2 cursor-pointer ${slotTime === item.time ? "text-indigo-500" : "text-gray-700 border border-gray-400 rounded-2xl"}`}
                  onClick={() => setSlotTime(item.time)}
                >
                  {item.time}
                </p>
              ))}
          </div>
          <button className=" px-14 py-3 text-sm items-start font-light my-6 bg-indigo-500 text-white  rounded-full">
            Book Appointment
          </button>
        </div>
        <RelatedDoctor  docId={docId} speciality={docInfo?.speciality}/>
      </div>
    )
  );
}

export default Appointment;
