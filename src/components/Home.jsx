import React from "react";
import pic from "../assets/pic.jpg";
import Typewriter from "typewriter-effect";
import About from "./About";
import Tranning from "./Tranning";
import Skill from "./Skill";
import Projects from "./Projects";
import ContactMe from "./ContactMe";

const Home = () => {
  return (
    <div>
      <div className="lg:flex animated-bg ">
        <div className="w-full text-4xl  flex flex-col justify-center items-center text-center">
          <p className="font-bold my-5">Hi There!</p>
          <p className="text-6xl">
            I'm{" "}
            <span className=" font-bold mb-4 text-rose-600"> SHIBLO DEV</span>
          </p>
          <div className=" font-bold text-4xl my-3 text-rose-700">
            <Typewriter
              options={{
                strings: ["Full Stack Developer(MERN)", "MERN Stack Developer"],
                autoStart: true,
                loop: true,
                delay: 200, // typing speed (ms per character)
                deleteSpeed: 50, // deleting speed
              }}
            />
          </div>

          <a
            href="/Professional_CV.pdf"
            download="Shiblo_CV.pdf"
            className="bg-red-500 hover:bg-green-600 text-white px-6 py-3 font-bold my-5 rounded-lg inline-block"
          >
            Download CV
          </a>
        </div>

        <div className="w-full  flex flex-col justify-center items-center  ">
          <div className="flex justify-center items-center h-screen">
            <img
              src={pic}
              alt="profile"
              className="w-3/5 lg:w-4/5 rounded-xl animate-float"
            />
          </div>
        </div>
      </div>
      <About></About>
      <Tranning></Tranning>
      <Projects></Projects>
      <Skill></Skill>
      <ContactMe></ContactMe>
    </div>
  );
};

export default Home;
