import React from "react";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/avatar.jpg"
            alt=""
            className="w-12 h-12 rounded-full ring-2 ring-white/40 object-cover"
            onError={(e: any) => (e.currentTarget.style.display = "none")}
          />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Your Name
            </h1>
            <p className="text-white/90 -mt-0.5">Software Developer</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-semibold">
          <a href="#home" className="hover:underline">
            Home
          </a>
          <a href="#cv" className="hover:underline">
            CV
          </a>
          <a href="#projects" className="hover:underline">
            Projects
          </a>
          <a href="#achievement" className="hover:underline">
            Achievement
          </a>
          <a href="#hobbies" className="hover:underline">
            Hobbies
          </a>
        </nav>
      </div>
    </header>
  );
}
