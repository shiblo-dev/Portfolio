import React from "react";
import { NavLink } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Logo from "../assets/shiblo logo.png";
import {
  faHome,
  faContactBook,
  faBlog,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { useGlobalContext } from "./ContextProvider";

const Header = () => {
  const { toggleTheme, theme } = useGlobalContext();
  // const navdata = (
  //   <>
  //     {/* <li>
  //       <a>Item 1</a>
  //     </li>
  //     <li>
  //       <details>
  //         <summary>Parent</summary>
  //         <ul className="p-2 bg-base-100 w-40 z-1">
  //           <li>
  //             <a>Submenu 1</a>
  //           </li>
  //           <li>
  //             <a>Submenu 2</a>
  //           </li>
  //         </ul>
  //       </details>
  //     </li>
  //     <li>
  //       <a>Item 3</a>
  //     </li> */}
  //
  //
  //   </>
  // );
  const navdata = (
    <>
      {" "}
      <li className="font-bold text-white text-base">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "bg-red-500  " : "bg-gray-600"
          }
        >
          <FontAwesomeIcon icon={faHome} />
          Home
        </NavLink>
      </li>
      <li className="font-bold text-white text-base">
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "bg-red-500  " : "bg-gray-600"
          }
        >
          <FontAwesomeIcon icon={faUserTie} />
          About
        </NavLink>
      </li>
      <li className="font-bold text-white text-base">
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "bg-red-500  " : "bg-gray-600"
          }
        >
          Projects
        </NavLink>
      </li>
      <li className="font-bold text-white text-base">
        <NavLink
          to="/blog"
          className={({ isActive }) =>
            isActive ? "bg-red-500  " : "bg-gray-600"
          }
        >
          <FontAwesomeIcon icon={faBlog} /> Blog
        </NavLink>
      </li>
      <li className="font-bold text-white text-base">
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "bg-red-500  " : "bg-gray-600"
          }
        >
          <FontAwesomeIcon icon={faContactBook} /> Contact Me
        </NavLink>
      </li>
      <button onClick={toggleTheme} className="btn">
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </>
  );
  return (
    <div>
      <div className="navbar bg-gray-600 shadow-sm fixed top-0 left-0 w-full z-50">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-wh"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100  z-1 mt-3 w-40 p-2 shadow"
            >
              {navdata}
            </ul>
          </div>
          <a className="btn btn-ghost text-4xl text-white hover:text-black ms-5">
            SHIBLO <img src={Logo} className="w-10 m-1" alt="logo" />
          </a>
        </div>
        <div className="navbar-end hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{navdata}</ul>
        </div>
      </div>
      <div className="h-16"></div>
    </div>
  );
};

export default Header;
