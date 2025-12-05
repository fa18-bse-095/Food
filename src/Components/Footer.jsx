<<<<<<< HEAD
// import React from 'react'
// import { FaLeaf,FaFacebook,FaInstagram,FaWhatsapp, FaTwitter } from "react-icons/fa";
// import { motion } from 'framer-motion';
// import { Fadleft, Fadright, Fadup } from '../../utility/Animation'

// const Footer = () => {
//   return (
//     <footer className=' py-12 bg-primary/10 mt-4 mb-2'>
//         <motion.div
//         variants={Fadup(0.1)}
//          initial="hidden"
//          whileInView={"visible"}

//          className=' container flex items-center justify-between '>
//         <div className=' flex gap-2 text-3xl items-center justify-center font-bold uppercase mt-6   '>
//             <h1 className=' text-primary '>Fruit</h1>
//             <p className=' text-secondary'>Store</p>
//             <p className=' text-green-600'><FaLeaf/></p>
//         </div>
//         <div className='  text-4xl'>
//         <div className='flex items-center justify-center gap-8 mt-6 font-bold hover:cursor-pointer transition '>
//             <FaFacebook className=' text-blue-500 bg-white hover:scale-110 duration-200'/>
//             <FaInstagram className=' text-pink-600  hover:scale-110 duration-200 '/>
//             <FaWhatsapp className=' text-green-800 hover:scale-110 duration-200 '/>
//             <FaTwitter className=' text-sky-300 hover:scale-110 duration-200'/>
//             </div>
        
       

//         </div>

//         </motion.div>
//     </footer>
//   )
// }

// export default Footer


// 

import React from "react";
import { FaLeaf, FaFacebook, FaInstagram, FaWhatsapp, FaTwitter } from "react-icons/fa";



const Footer = () => {
  return (
    <footer className=" container ">
      <div
        // variants={Fadup(0.1)}
        // initial="hidden"
        // whileInView="visible"
        className=" flex flex-col md:flex-row items-start justify-evenly gap-4 m-2"
      >
        {/* Brand Section */}
        <div className="flex flex-col items-start gap-2">
          <div className="flex gap-2 text-3xl items-center font-bold uppercase">
            <h1 className="text-secondary">Fayaz</h1>
            <p className="text-secondary">Ahmad Foods</p>
            <p className="text-green-600">
              
            </p>
          </div>
          <p className="text-white font-bold max-w-xs mt-2">
          No Time to Cook? No Problem! Order now and enjoy restaurant-quality food from the comfort of your home!
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl text-white font-bold">Quick Links</h2>
          <ul className="text-gray-200 space-y-2">
            <li>
              <a href="/" className="hover:text-primary transition hover:bg-purple-500">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-primary transition hover:bg-purple-500">
                About
              </a>
            </li>
            <li>
              <a href="/menu" className="hover:text-primary transition hover:bg-purple-500">
                Menu
              </a>
            </li>
            <li>
              <a href="/account" className="hover:text-primary transition hover:bg-purple-500">
                Account
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl text-white font-bold">Contact Us</h2>
          <p className="text-white">
            Email: <a href="mailto:yasinahmad919@gmail.com" className="hover:text-primary transition hover:bg-purple-600">yasinahmad919@gmail.com</a>
          </p>
          <p className="text-gray-200">Phone: +923411190506</p>
          <p className="text-gray-200">Address: 123 Gumbad Maira Mingora Swat</p>
        </div>

        {/* Social Media Links */}
        <div>
          <h2 className="text-md font-bold text-gray-200">Follow Us</h2>
          <div className="flex items-center gap-4 mt-4 text-4xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="text-blue-500 hover:scale-110 duration-200 cursor-pointer" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-pink-600 hover:scale-110 duration-200 cursor-pointer" />
            </a>
            <a
              href="https://wa.me/923411190506"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 duration-200 cursor-pointer"
            >
              <FaWhatsapp className="text-green-600 " />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="text-sky-400 hover:scale-110 duration-200 cursor-pointer" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="mt-4 border-t border-gray-200 pt-2 pb-0 text-center text-gray-200  mb-10">
        <p>
          Fayaz Ahmad Foods.| Designed with ❤️ by Yasin Ahmad.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

=======
// import React from 'react'
// import { FaLeaf,FaFacebook,FaInstagram,FaWhatsapp, FaTwitter } from "react-icons/fa";
// import { motion } from 'framer-motion';
// import { Fadleft, Fadright, Fadup } from '../../utility/Animation'

// const Footer = () => {
//   return (
//     <footer className=' py-12 bg-primary/10 mt-4 mb-2'>
//         <motion.div
//         variants={Fadup(0.1)}
//          initial="hidden"
//          whileInView={"visible"}

//          className=' container flex items-center justify-between '>
//         <div className=' flex gap-2 text-3xl items-center justify-center font-bold uppercase mt-6   '>
//             <h1 className=' text-primary '>Fruit</h1>
//             <p className=' text-secondary'>Store</p>
//             <p className=' text-green-600'><FaLeaf/></p>
//         </div>
//         <div className='  text-4xl'>
//         <div className='flex items-center justify-center gap-8 mt-6 font-bold hover:cursor-pointer transition '>
//             <FaFacebook className=' text-blue-500 bg-white hover:scale-110 duration-200'/>
//             <FaInstagram className=' text-pink-600  hover:scale-110 duration-200 '/>
//             <FaWhatsapp className=' text-green-800 hover:scale-110 duration-200 '/>
//             <FaTwitter className=' text-sky-300 hover:scale-110 duration-200'/>
//             </div>
        
       

//         </div>

//         </motion.div>
//     </footer>
//   )
// }

// export default Footer


// 

import React from "react";
import { FaLeaf, FaFacebook, FaInstagram, FaWhatsapp, FaTwitter } from "react-icons/fa";



const Footer = () => {
  return (
    <footer className=" container ">
      <div
        // variants={Fadup(0.1)}
        // initial="hidden"
        // whileInView="visible"
        className=" flex flex-col md:flex-row items-start justify-evenly gap-4 m-2"
      >
        {/* Brand Section */}
        <div className="flex flex-col items-start gap-2">
          <div className="flex gap-2 text-3xl items-center font-bold uppercase">
            <h1 className="text-secondary">Fayaz</h1>
            <p className="text-secondary">Ahmad Foods</p>
            <p className="text-green-600">
              
            </p>
          </div>
          <p className="text-white font-bold max-w-xs mt-2">
          No Time to Cook? No Problem! Order now and enjoy restaurant-quality food from the comfort of your home!
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl text-white font-bold">Quick Links</h2>
          <ul className="text-gray-200 space-y-2">
            <li>
              <a href="/" className="hover:text-primary transition hover:bg-purple-500">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-primary transition hover:bg-purple-500">
                About
              </a>
            </li>
            <li>
              <a href="/menu" className="hover:text-primary transition hover:bg-purple-500">
                Menu
              </a>
            </li>
            <li>
              <a href="/account" className="hover:text-primary transition hover:bg-purple-500">
                Account
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl text-white font-bold">Contact Us</h2>
          <p className="text-white">
            Email: <a href="mailto:yasinahmad919@gmail.com" className="hover:text-primary transition hover:bg-purple-600">yasinahmad919@gmail.com</a>
          </p>
          <p className="text-gray-200">Phone: +923411190506</p>
          <p className="text-gray-200">Address: 123 Gumbad Maira Mingora Swat</p>
        </div>

        {/* Social Media Links */}
        <div>
          <h2 className="text-md font-bold text-gray-200">Follow Us</h2>
          <div className="flex items-center gap-4 mt-4 text-4xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="text-blue-500 hover:scale-110 duration-200 cursor-pointer" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-pink-600 hover:scale-110 duration-200 cursor-pointer" />
            </a>
            <a
              href="https://wa.me/923411190506"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 duration-200 cursor-pointer"
            >
              <FaWhatsapp className="text-green-600 " />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="text-sky-400 hover:scale-110 duration-200 cursor-pointer" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="mt-4 border-t border-gray-200 pt-2 pb-0 text-center text-gray-200  mb-10">
        <p>
          Fayaz Ahmad Foods.| Designed with ❤️ by Yasin Ahmad.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
