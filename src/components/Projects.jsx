import React, { useState } from "react";

import Footer from "./Footer";
import { Link } from "react-router";
import Bgimg from "../assets/laptop.png";
import htmlandcss from "../assets/skill logos/htmlcss.png";
import tailwind from "../assets/skill logos/tailwind.png";
import busticket from "../assets/skill logos/busticket.png";
const Projects = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="my-5 md:my-15">
      <h1 className="text-5xl font-bold text-center my-5 md:my-15">
        My Projects
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-5 justify-items-center ">
        <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-lg group ">
          {/* Background Image Section */}
          <div
            className="h-72 bg-cover bg-center relative"
            style={{
              backgroundImage: `url(${htmlandcss})`,
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="text-center mb-4">
                <h2 className="text-yellow-300 text-xl font-bold bg-black/50 px-3 py-1 my-2 rounded-lg">
                  Project With HTML and CSS
                </h2>

                <div>
                  <button
                    onClick={() => setIsOpen(true)}
                    className="text-black text-lg font-bold  px-3 py-1 rounded-xl bg-yellow-400 transition"
                  >
                    View Details
                  </button>

                  {/* Modal */}
                  {isOpen && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                      <div className="bg-white rounded-2xl p-6 w-94  shadow-lg">
                        <h2 className="text-xl text-black font-bold mb-3">
                          About Project
                        </h2>
                        <p className="text-gray-700 mb-4 text-justify">
                          This project is a simple and responsive web design
                          created using only HTML and Raw CSS. The main goal of
                          this project is to practice and demonstrate
                          fundamental front-end development skills without using
                          any frameworks or libraries.
                        </p>

                        <div className="flex justify-center text-black font-bold text-2xl gap-3">
                          <button
                            onClick={() => setIsOpen(false)}
                            className="px-5 pb-1  hover:bg-green-600 transition  bg-gray-400   rounded-lg"
                          >
                            close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="https://shiblo-dev.github.io/Projects-1-only-html-CSS/"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  View live
                </Link>

                <Link
                  to="https://github.com/shiblo-dev/Projects-1-only-html-CSS"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  Git Client
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-lg group">
          {/* Background Image Section */}
          <div
            className="h-72 bg-cover bg-center relative"
            style={{
              backgroundImage: `url(${Bgimg})`,
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="text-center mb-4">
                <h2 className="text-yellow-300 text-xl font-bold bg-black/50 px-3 py-1 my-2 rounded-lg">
                  Project With Boostrap
                </h2>

                <div>
                  <button
                    onClick={() => setIsOpen(true)}
                    className="text-black text-lg font-bold  px-3 py-1 rounded-xl bg-yellow-400 transition"
                  >
                    View Details
                  </button>

                  {/* Modal */}
                  {isOpen && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                      <div className="bg-white rounded-2xl p-6 w-94  shadow-lg">
                        <h2 className="text-xl font-bold mb-3 text-black ">
                          {" "}
                          About Project
                        </h2>
                        <p className="text-gray-600 mb-4 text-justify">
                          This project is a responsive and modern web interface
                          built using HTML, CSS, and Bootstrap 5 framework. The
                          main objective of this project is to practice
                          front-end development by utilizing Bootstrap’s
                          built-in components and grid system along with custom
                          CSS styling.
                        </p>

                        <div className="flex justify-center text-black font-bold text-2xl gap-3">
                          <button
                            onClick={() => setIsOpen(false)}
                            className="px-5 pb-1  hover:bg-green-600 transition  bg-gray-400   rounded-lg"
                          >
                            close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="https://shiblo-dev.github.io/Projects-2-Bootstrap-5/"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  View live
                </Link>

                <Link
                  to="https://github.com/shiblo-dev/Projects-2-Bootstrap-5"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  Git Client
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-lg group">
          {/* Background Image Section */}
          <div
            className="h-72 bg-cover bg-center relative"
            style={{
              backgroundImage: `url(${tailwind})`,
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="text-center mb-4">
                <h2 className="text-yellow-300 text-xl font-bold bg-black/50 px-3 py-1 my-2 rounded-lg">
                  Project With Tailwind
                </h2>
                <div>
                  <button
                    onClick={() => setIsOpen(true)}
                    className="text-black text-lg font-bold  px-3 py-1 rounded-xl bg-yellow-400 transition"
                  >
                    View Details
                  </button>

                  {/* Modal */}
                  {isOpen && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                      <div className="bg-white text-black rounded-2xl p-6 w-94  shadow-lg">
                        <h2 className="text-xl font-bold mb-3">
                          About Project
                        </h2>
                        <p className="text-gray-600 mb-4 text-justify">
                          This is a simple and responsive web project built
                          using HTML, CSS, and Tailwind CSS framework. The main
                          goal of this project is to practice modern front-end
                          development using utility-first styling with Tailwind
                          CSS.
                        </p>

                        <div className="flex justify-center text-black font-bold text-2xl gap-3">
                          <button
                            onClick={() => setIsOpen(false)}
                            className="px-5 pb-1  hover:bg-green-600 transition  bg-gray-400   rounded-lg"
                          >
                            close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="https://shiblo-dev.github.io/Projects-3-tailwind-/"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  View live
                </Link>

                <Link
                  to="https://github.com/shiblo-dev/Projects-3-tailwind-"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  Git Client
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-lg group">
          {/* Background Image Section */}
          <div
            className="h-72 bg-cover bg-center relative"
            style={{
              backgroundImage: `url(${busticket})`,
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="text-center mb-4">
                <h2 className="text-yellow-300 text-xl font-bold bg-black/50 px-3 py-1 my-2 rounded-lg">
                  Bus Tickets Booking project
                </h2>
                <div>
                  <button
                    onClick={() => setIsOpen(true)}
                    className="text-black text-lg font-bold  px-3 py-1 rounded-xl bg-yellow-400 transition"
                  >
                    View Details
                  </button>

                  {/* Modal */}
                  {isOpen && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                      <div className="bg-white text-black rounded-2xl p-6 w-94  shadow-lg">
                        <h2 className="text-xl font-bold mb-3">
                          {" "}
                          About Project
                        </h2>
                        <p className="text-gray-600 mb-4 text-justify">
                          This project is a modern and responsive web
                          application built using HTML, JavaScript, Tailwind
                          CSS, and DaisyUI. The main goal of this project is to
                          practice dynamic front-end development along with
                          utility-first styling and pre-built UI components.
                        </p>

                        <div className="flex justify-center text-black font-bold text-2xl gap-3">
                          <button
                            onClick={() => setIsOpen(false)}
                            className="px-5 pb-1  hover:bg-green-600 transition  bg-gray-400   rounded-lg"
                          >
                            close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="https://shiblo-dev.github.io/Project-4-Bus-Tickets-booking/"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  View live
                </Link>

                <Link
                  to="https://github.com/shiblo-dev/Project-4-Bus-Tickets-booking"
                  className="text-white text-lg font-bold bg-black/50 px-3 py-1 rounded-xl hover:bg-blue-600 transition"
                >
                  Git Client
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
