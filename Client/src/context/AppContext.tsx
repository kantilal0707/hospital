import React from "react";
import { createContext } from "react";
import { doctors } from "../assets/assets_frontend/assests";
export const appContext = createContext();
const AppContextProvider = (props:any) => {
  const currencySymbol = "$"; // Assuming Indian Rupee symbol
  const value = {
    doctors,
    currencySymbol
  };
  return (
    <appContext.Provider value={value}>{props.children}</appContext.Provider>
  );
};
export default AppContextProvider;

