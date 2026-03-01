import React from "react";
import Header from "../components/Header";
import Speciallity from "../components/Speciallity";
import TopDoctor from "../components/TopDoctor";
import Banner from "../components/Banner";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Header />
      <Speciallity />
      <TopDoctor />
      <Banner />
      
    </div>
  );
};
export default Home;
