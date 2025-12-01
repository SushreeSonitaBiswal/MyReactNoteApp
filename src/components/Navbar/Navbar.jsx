import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="h-[60px] w-full bg-slate-500 flex items-center justify-between pt-4">
      <div className="h-full w-[20%] pl-10">Logo</div>
      <div className="h-full w-[60%]">
        <ul className="flex items-center justify-evenly cursor-pointer">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
        </ul>
      </div>
      <div className="h-full w-[20%] pb-16 flex justify-center items-center pt-12">
        <button
          onClick={toggleTheme}
          className="text-white px-8 py-3 rounded-full font-semibold
                     bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500
                     hover:from-yellow-500 hover:via-red-500 hover:to-pink-500
                     transition-all duration-300"
        >
          {theme === "light" ? "Light Theme" : "Dark Theme"}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
