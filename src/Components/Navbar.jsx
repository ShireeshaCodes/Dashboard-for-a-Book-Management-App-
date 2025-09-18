import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow z-50">
    <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
      <h1 className="text-xl font-bold">Book Management</h1>
      <div className="flex gap-6">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"
          }
        >
          About
        </NavLink>
      </div>
    </div>
  </nav>
);

export default Navbar;
