import React from "react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-indigo-500 from-10% via-sky-500 to-emerald-500 to-90% py-4 fixed bottom-0 w-full text-white text-center">
      <div className="container mx-auto px-4">
        <p>
          &copy; {currentYear} Abdifetah Ali. All rights reserved. Long live
          Palestine.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
