import React, { useState } from 'react';
import { LiaToothSolid } from 'react-icons/lia';
import { Link } from 'react-router-dom';
import { MdLanguage } from 'react-icons/md';
import ModernTranslate from '../ModernTranslate';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <nav className="h-[70px] fixed top-0 w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-40 bg-white text-gray-700 shadow-[0px_4px_25px_0px_#0000000D]">

      
      <Link to="/" className="text-2xl flex items-center gap-2">
        <LiaToothSolid className="text-3xl text-indigo-600" />
        <span className="text-[#6B7280] font-bold">Dentist</span>
      </Link>

     
      <ul className="md:flex hidden items-center gap-10">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link to={link.path} className="hover:text-indigo-600 transition font-medium">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">

        {/* Language Switcher */}
        <div
          onClick={() => window.changeLanguage()}
          className="flex items-center justify-center w-10 h-10 hover:bg-gray-100 rounded-full cursor-pointer transition-all"
        >
          <MdLanguage size={24} className="text-[#1954B3]" />
          {/* استدعاء المكون ليحمل المحرك في الخلفية */}
          <ModernTranslate />
        </div>

        {/* Appointment Button */}
        <button className="bg-[#1954B3] text-white border border-[#1954B3] md:inline hidden text-sm hover:bg-opacity-90 active:scale-95 transition-all w-40 h-11 rounded-full font-medium">
          Appointment
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-block md:hidden active:scale-90 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="#000">
            <path d="M 3 7 A 1.0001 1.0001 0 1 0 3 9 L 27 9 A 1.0001 1.0001 0 1 0 27 7 L 3 7 z M 3 14 A 1.0001 1.0001 0 1 0 3 16 L 27 16 A 1.0001 1.0001 0 1 0 27 14 L 3 14 z M 3 21 A 1.0001 1.0001 0 1 0 3 23 L 27 23 A 1.0001 1.0001 0 1 0 27 21 L 3 21 z"></path>
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`absolute top-[70px] left-0 w-full bg-white p-6 shadow-lg md:hidden transition-all duration-300 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
        <ul className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link to={link.path} onClick={() => setIsOpen(false)} className="text-base font-medium block border-b pb-2">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <button className="bg-[#1954B3] text-white mt-6 w-full h-11 rounded-full font-medium">
          Appointment
        </button>
      </div>
    </nav>
  );
}