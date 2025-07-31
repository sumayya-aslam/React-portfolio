import React from "react";

export default function Navbar() {
  return (
    <header className="bg-gray-900 text-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
     
        <h1 className="text-2xl font-bold tracking-wide">Sumayya</h1>

      
        <ul className="flex space-x-6 text-sm font-medium">
          <li>
            <a href="#home" className="hover:text-yellow-400 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-yellow-400 transition">
              About
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-yellow-400 transition">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-yellow-400 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

