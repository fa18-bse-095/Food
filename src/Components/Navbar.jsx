<<<<<<< HEAD
// 

import React, { useState, useRef, useEffect } from 'react';
import { FaCaretDown, FaTimes } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { NavLink } from 'react-router-dom';
import fayaz from "../Asets/fayazlogo.png";
import { motion } from 'framer-motion';

const Navbar = () => {
  const [open, setOpen] = useState(false);   // dropdown state
  const [nav, setNav] = useState(true);      // mobile menu state

  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setNav(true); // close mobile menu
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavbar = () => {
    setNav(!nav);
  };

  const menu = ["Pizza", "Burger", "Rice"];

  return (
    <>
      <nav className="w-full bg-pink-900/90 shadow-md fixed top-0 left-0 right-0 z-50">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="container max-w-[1240px] shadow-lg font-bold text-white flex justify-between items-center m-auto px-4 h-16 sticky z-10 py-10"
        >
          {/* Logo */}
          <div className="flex">
            <img src={fayaz} className="w-28 h-16 rounded-lg" alt="logo" />
            <h1 className="font-bold text-2xl text-secondary w-full mx-4 my-4">Fayaz Foods</h1>
          </div>

          {/* Desktop Menu */}
          <ul className="md:flex hidden gap-10 pr-12 cursor-pointer">
            <li className="p-4">
              <NavLink to="/" className="text-white hover:text-pink-500 hover:scale-105 hover:duration-300">Home</NavLink>
            </li>
            <li className="p-4">
              <NavLink to="/about" className="text-white hover:transition-all translate-x-5 scale-105 duration-200 hover:text-pink-500">About</NavLink>
            </li>
            <li className="p-4">
              <NavLink to="/menu" className="text-white hover:transition-all translate-x-5 scale-105 duration-200 hover:text-pink-500">Menu</NavLink>
            </li>

            {/* Categories Dropdown */}
            <li
              className="p-4 text-left relative flex items-center gap-1"
              onClick={() => setOpen(!open)}
              ref={dropdownRef}
            >
              Categories
              <div className="hover:cursor-pointer">
                <FaCaretDown />
              </div>

              {open && (
                <div className="bg-gray-900 text-center p-6 w-full shadow-md absolute font-bold top-12 rounded-md ml-6 z-10 gap-3 text-white">
                  <ul>
                    {menu.map((item, index) => (
                      <li key={index}>
                        <NavLink
                          to={item}
                          className="block hover:cursor-pointer hover:bg-black duration-150 rounded-md my-2 hover:text-sky-500 p-2"
                          onClick={() => setOpen(false)} // close dropdown after selecting
                        >
                          {item}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            {/* Account Button */}
            <NavLink to="/account">
              <button className="bg-green-400 text-white p-3 rounded-md hover:text-pink-500 hover:scale-125 duration-300">
                Account
              </button>
            </NavLink>
          </ul>

          {/* Mobile Menu Button */}
          <div onClick={handleNavbar} className="block md:hidden">
            {!nav ? (
              <FaTimes size={24} className="cursor-pointer" />
            ) : (
              <CiMenuBurger size={24} className="cursor-pointer" />
            )}
          </div>

          {/* Mobile Sidebar */}
          <div
            ref={mobileMenuRef}
            className={
              !nav
                ? "fixed left-0 top-0 w-[40%] sm:w-[60%] md:w-[20%] h-full border-r border-r-gray-600 bg-pink-900 transition-all duration-500 z-10 lg:hidden"
                : "fixed left-[-200px]"
            }
          >
            <h1 className="font-bold text-2xl text-yellow-500 w-full m-4">Menu</h1>
            <ul className="text-white p-4 uppercase">
              <NavLink to="/"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Home</li></NavLink>
              <NavLink to="/about"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">About</li></NavLink>
              <NavLink to="/menu"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Menu</li></NavLink>
              <NavLink to="/pizza"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Pizza</li></NavLink>
              <NavLink to="/burger"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Burger</li></NavLink>
              <NavLink to="/rice"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Rice</li></NavLink> 
              <NavLink to="/account"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Account</li></NavLink>
            </ul>
          </div>
        </motion.div>
      </nav>
    </>
  );
};

export default Navbar;
=======
// 

import React, { useState, useRef, useEffect } from 'react';
import { FaCaretDown, FaTimes } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { NavLink } from 'react-router-dom';
import fayaz from "../Asets/fayazlogo.png";
import { motion } from 'framer-motion';

const Navbar = () => {
  const [open, setOpen] = useState(false);   // dropdown state
  const [nav, setNav] = useState(true);      // mobile menu state

  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setNav(true); // close mobile menu
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavbar = () => {
    setNav(!nav);
  };

  const menu = ["Pizza", "Burger", "Rice"];

  return (
    <>
      <nav className="container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="container max-w-[1240px] shadow-lg font-bold text-white flex justify-between items-center m-auto px-4 h-16 sticky z-10 py-10"
        >
          {/* Logo */}
          <div className="flex">
            <img src={fayaz} className="w-28 h-16 rounded-lg" alt="logo" />
            <h1 className="font-bold text-2xl text-secondary w-full mx-4 my-4">Fayaz Foods</h1>
          </div>

          {/* Desktop Menu */}
          <ul className="md:flex hidden gap-10 pr-12 cursor-pointer">
            <li className="p-4">
              <NavLink to="/" className="text-white hover:text-pink-500 hover:scale-105 hover:duration-300">Home</NavLink>
            </li>
            <li className="p-4">
              <NavLink to="/about" className="text-white hover:transition-all translate-x-5 scale-105 duration-200 hover:text-pink-500">About</NavLink>
            </li>
            <li className="p-4">
              <NavLink to="/menu" className="text-white hover:transition-all translate-x-5 scale-105 duration-200 hover:text-pink-500">Menu</NavLink>
            </li>

            {/* Categories Dropdown */}
            <li
              className="p-4 text-left relative flex items-center gap-1"
              onClick={() => setOpen(!open)}
              ref={dropdownRef}
            >
              Categories
              <div className="hover:cursor-pointer">
                <FaCaretDown />
              </div>

              {open && (
                <div className="bg-pink-600 text-center p-6 w-full shadow-md absolute font-bold top-12 rounded-md ml-6 z-10 gap-3 text-white">
                  <ul>
                    {menu.map((item, index) => (
                      <li key={index}>
                        <NavLink
                          to={item}
                          className="block hover:cursor-pointer hover:bg-black duration-150 rounded-md my-2 hover:text-sky-500 p-2"
                          onClick={() => setOpen(false)} // close dropdown after selecting
                        >
                          {item}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            {/* Account Button */}
            <NavLink to="/account">
              <button className="bg-green-400 text-white p-3 rounded-md hover:text-pink-500 hover:scale-125 duration-300">
                Account
              </button>
            </NavLink>
          </ul>

          {/* Mobile Menu Button */}
          <div onClick={handleNavbar} className="block md:hidden">
            {!nav ? (
              <FaTimes size={24} className="cursor-pointer" />
            ) : (
              <CiMenuBurger size={24} className="cursor-pointer" />
            )}
          </div>

          {/* Mobile Sidebar */}
          <div
            ref={mobileMenuRef}
            className={
              !nav
                ? "fixed left-0 top-0 w-[40%] sm:w-[60%] md:w-[20%] h-full border-r border-r-gray-600 bg-pink-900 transition-all duration-500 z-10 lg:hidden"
                : "fixed left-[-200px]"
            }
          >
            <h1 className="font-bold text-2xl text-yellow-500 w-full m-4">Menu</h1>
            <ul className="text-white p-4 uppercase">
              <NavLink to="/"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Home</li></NavLink>
              <NavLink to="/about"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">About</li></NavLink>
              <NavLink to="/menu"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Menu</li></NavLink>
              <NavLink to="/account"><li onClick={() => setNav(true)} className="p-4 border-b border-b-gray-500">Account</li></NavLink>
            </ul>
          </div>
        </motion.div>
      </nav>
    </>
  );
};

export default Navbar;
>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
