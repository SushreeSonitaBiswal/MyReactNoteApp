// src/pages/AuthorContext.jsx
import React, { createContext, useContext, useState } from "react";

const AuthorContext = createContext();

export const useAuth = () => useContext(AuthorContext);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("jwttoken"));

  const login = () => setIsLoggedIn(true);

  const logout = () => {
    localStorage.removeItem("jwttoken");
    setIsLoggedIn(false);
  };
  return (
    <AuthorContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthorContext.Provider>
  );
};



// import React.{createContext,useContext,useState} from "react"

// const AuthorContext = createContext();

// export const useAuth ()=> useContext(AuthorContext);
// export const AuthProvider = ({children)} =>{
//   const[isLoggedIn,setIsLoggedIn] = useState(!!localStorage.getItem("jwttoken"));
//   const login = ()=> setIsLoggedIn(true):
//   const logout = ()=>{
//     localStorage.removeItem("jwttoken");
//     setIsLoggedIn(false);
//   };
//   return(
//     <AuthorContext.Provider value={{isLoggedIn,login,logout
//       {children}
//     </AuthorContext>
//   )
// }