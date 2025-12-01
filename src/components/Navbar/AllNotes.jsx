import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const AllNotes= () => {
  return (
    <div className="w-full h-full flex">
      {/* Sidebar */}
      <div className="w-[20%] h-[700px] bg-gray-400 pr-10">
        <ul className="pl-4 pt-10 space-y-2 text-lg">
            <li>
            <NavLink
              to="prerequisites"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200'
                }`
              }
            >
              Pre-requisites
            </NavLink>
          </li>
          <li>
            <NavLink
              to="introduction"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200'
                }`
              }
            >
             Introduction
            </NavLink>
          </li>
          <li>
            <NavLink
              to="fragments"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200'
                }`
              }
            >
            Fragments
            </NavLink>
          </li>
          <li>
            <NavLink
              to="props"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200'
                }`
              }
            >
             Props
            </NavLink>
          </li>
          <li>
            <NavLink
              to="conditionalrendering"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200'
                }`
              }
            >
             ConditionalRendering
            </NavLink>
          </li>
          <li>
            <NavLink
              to="allhooks"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200'
                }`
              }
            >All Hooks
            </NavLink>
          </li>
          <li>
            <NavLink
              to="forms"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200 '
                }`
              }
            >
             Forms
            </NavLink>
            </li>
            <li>
            <NavLink
              to="routing"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200 '
                }`
              }
            >
            Routing
            </NavLink>
            </li>
            <li>
            <NavLink
              to="advanceconcepts"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200 '
                }`
              }
            >
           Advance Concepts
            </NavLink>
            </li>
            <li>
            <NavLink
              to="allcommands"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200 '
                }`
              }
            >
          All Commands
            </NavLink>
            </li>
            <li>
            <NavLink
              to="allprojects"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-colors duration-200 ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-white text-black hover:bg-blue-200 '
                }`
              }
            >
           All Projects
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Right container */}
      <div className="w-[80%] h-[700px] bg-white p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default AllNotes;
