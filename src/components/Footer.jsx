import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer  w-full  bg-neutral text-neutral-content items-center p-4">
        <p className="mx-auto flex text-lg">
          Copyright © {new Date().getFullYear()} - All right reserved by{" "}
          <span className="text-red-400">Shiblo Dev</span>
        </p>
      </footer>
    </div>
  );
};

export default Footer;
