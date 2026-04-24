import React from "react";
import profile from "../assets/Shiblo.jpg";
import Footer from "./Footer";
import Skill from "./Skill";
import Tranning from "./Tranning";

const About = () => {
  return (
    <div>
      <div className="lg:flex p-5 bg-gray-300 text-black rounded">
        <div className="lg:w-1/4">
          <img src={profile} alt="" className="w-96 mx-auto rounded mt-5" />
        </div>
        <div className="lg:w-3/4 text-justify ">
          <h2 className="text-5xl text-red-500 font-bold my-3 lg:ps-10">
            INTRODUCE MYSELF
          </h2>

          <div className="lg:ps-10 text-lg">
            <p className="  mb-4 ">
              Hi, I'm <strong>Shiblo Dev</strong> , a passionate and
              professional Full Stack Web Developer from Bangladesh. I enjoy
              building modern, responsive, and user-friendly web applications.
            </p>
            <p className="  mb-4">
              I have experience working with{" "}
              <strong>HTML5, CSS3, Bootstrap 5, and Tailwind CSS</strong> to
              create clean and responsive user interfaces. On the front-end, I
              mainly work with <strong>JavaScript and React</strong> to build
              dynamic and interactive applications.
            </p>
            <p className="  mb-4">
              For the back-end, I use <strong>Node.js and Express.js</strong> to
              develop secure and scalable APIs, and <strong>MongoDB</strong> for
              database management. I also implement{" "}
              <strong>Firebase Authentication</strong> for secure login and
              registration systems.
            </p>
            <p>
              I love learning new technologies and continuously improving my
              development skills. My goal is to build high-quality web
              applications that provide great user experiences and solve
              real-world problems.
            </p>
            <a
              href="/Professional_CV.pdf"
              download="Shiblo_CV.pdf"
              className="bg-red-500 hover:bg-green-600 text-white px-6 py-3 font-bold my-5 rounded-lg inline-block"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
