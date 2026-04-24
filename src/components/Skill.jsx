import React from "react";
import html from "../assets/skill logos/html5_logo.png";
import css from "../assets/skill logos/CSS3_logo.png";
import boostrap from "../assets/skill logos/Bootstrap5_logo.png";
import tailwind from "../assets/skill logos/TailwindCSS_logo.png";
import js from "../assets/skill logos/Js_logo.png";
import react from "../assets/skill logos/React_logo.png";
import firebase from "../assets/skill logos/firebase_logo.png";
import nodejs from "../assets/skill logos/nodejs_logo.png";
import expressjs from "../assets/skill logos/expressjs_logo.png";
import mongoDB from "../assets/skill logos/mongoDB_logo.png";

const Skill = () => {
  return (
    <div className="text-center  ">
      <h1 className="text-5xl font-bold py-15 md:py-20 text-red-700">
        PROFESSIONAL SKILL
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center gap-5 py-5">
        <div>
          <img className="w-40 h-44 border p-2 rounded-xl" src={html} alt="" />
        </div>
        <div>
          <img className="w-40 h-44 border p-2 rounded-xl" src={css} alt="" />
        </div>
        <div>
          <img
            className="w-40 h-44 border p-2 rounded-xl"
            src={boostrap}
            alt=""
          />
        </div>
        <div>
          <img
            className="w-40 h-44 border p-2 rounded-xl"
            src={tailwind}
            alt=""
          />
        </div>
        <div>
          <img className="w-40 h-44 border p-2 rounded-xl" src={js} alt="" />
        </div>
        <div>
          <img className="w-40 h-44 border p-2 rounded-xl" src={react} alt="" />
        </div>
        <div>
          <img
            className="w-40 h-44 border p-2 rounded-xl"
            src={firebase}
            alt=""
          />
        </div>
        <div>
          <img
            className="w-40 h-44 border p-2 rounded-xl"
            src={nodejs}
            alt=""
          />
        </div>

        <div>
          <img
            className="w-40 h-44 border p-2 rounded-xl"
            src={expressjs}
            alt=""
          />
        </div>
        <div>
          <img
            className="w-40 h-44 border p-2 rounded-xl"
            src={mongoDB}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Skill;
