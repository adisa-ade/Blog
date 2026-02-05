import React from "react";
import { Link } from "@tanstack/react-router";
import { useLocation } from '@tanstack/react-router'


function Header() {
  
  // current url location
  const location = useLocation()  
  return (
    <div className="navbar bg-base-100 flex justify-between shadow-sm">
      <div className="flex">
        <a className="btn btn-ghost text-xl">Authentic.</a>
      </div>
      <div>
        <ul className="menu menu-horizontal px-1 space-x-10">
          <li>
            <Link to="/" className={`${location.pathname === "/" && 'bg-purple-900 text-white'}`}>Home</Link>
          </li>
          <li>
            <Link to="/about" className={`${location.pathname === "/about" && 'bg-purple-900 text-white '}`}>About</Link>
          </li>
          <li>
            <Link to="/contact" className={`${location.pathname === "/contact" && 'bg-purple-900 text-white '}`}>Contact</Link>
          </li>
        </ul>
      </div>
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="input input-bordered w-24 md:w-auto"
        />
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">Profile</a>
            </li>
            <li>
              <a>Login</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Header;
