import React from 'react'
import firstimage from "../Asets/poh.png"

import { FaArrowCircleRight } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Fadleft,Faddown,Fadright } from '../ut/Animation';



function Hero() {
    return (
        <>
            <div  className=' text-white px-10'>
                <div className=''>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-20 place-items-center min-h-[600px] w-full '>
                        <motion.div
                         variants={Fadright(0.1 )}
                        initial="hidden"
                        whileInView={"visible"} 
                        
                         className='space-y-7 order-2 sm:order-1  justify-between font-averia  '>
                            <h1 className='capitalize text-3xl lg:text-5xl  '>Fresh & Healthy meal plan <span className='text-sky-400 italic text-5xl'> delivery </span> in Fayaz Ahmad Foods</h1>
                            <p className='capitalize'>Delicious meals deliverd to your door from 1200 per week</p>
                           <NavLink to={'/menu'}>
                           <div className='flex items-center'>
                                <button className='text-white text-xl  rounded-md p-2 capitalize bg-pink-600 cursor-pointer hover:scale-105 duration-300 mt-2'>check your plain menu </button>
                                <FaArrowCircleRight size={30} className='fill-red-600 inline-block hover:!translate-x-3 duration-200 p-2 h-[40px] w-[40px]  text-white' />
                            </div>
                           </NavLink>
                        </motion.div>
                        <div className='order-1 sm:order-2'>
                            <motion.img
                             variants={Faddown(0.1 )}
                        initial="hidden"
                        whileInView={"visible"} 
                             src={firstimage} className='w-[100%] rounded-l-full  '></motion.img>
                        </div>


                    </div>

                </div>


            </div>
        </>
    )
}

export default Hero