<<<<<<< HEAD
// import React from 'react'
// import firstimage from "../Asets/poh.png"

// import { FaArrowCircleRight } from "react-icons/fa";
// import { NavLink } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { Fadleft,Faddown,Fadright } from '../ut/Animation';



// function Hero() {
//     return (
//         <>
//             <div  className=' text-white px-10'>
//                 <div className=''>
//                     <div className='grid grid-cols-1 md:grid-cols-2 gap-20 place-items-center min-h-[600px] w-full '>
//                         <motion.div
//                          variants={Fadright(0.1 )}
//                         initial="hidden"
//                         whileInView={"visible"} 
                        
//                          className='space-y-7 order-2 sm:order-1  justify-between font-averia  '>
//                             <h1 className='capitalize text-3xl lg:text-5xl  '>Fresh & Healthy meal plan <span className='text-sky-400 italic text-5xl'> delivery </span> in Fayaz Ahmad Foods</h1>
//                             <p className='capitalize'>Delicious meals deliverd to your door from 1200 per week</p>
//                            <NavLink to={'/menu'}>
//                            <div className='flex items-center'>
//                                 <button className='text-white text-xl  rounded-md p-2 capitalize bg-pink-600 cursor-pointer hover:scale-105 duration-300 mt-2'>check your plain menu </button>
//                                 <FaArrowCircleRight size={30} className='fill-red-600 inline-block hover:!translate-x-3 duration-200 p-2 h-[40px] w-[40px]  text-white' />
//                             </div>
//                            </NavLink>
//                         </motion.div>
//                         <div className='order-1 sm:order-2'>
//                             <motion.img
//                              variants={Faddown(0.1 )}
//                         initial="hidden"
//                         whileInView={"visible"} 
//                              src={firstimage} className='w-[100%] rounded-l-full  '></motion.img>
//                         </div>


//                     </div>

//                 </div>


//             </div>
//         </>
//     )
// }

// export default Hero

import React from 'react'
import { FaArrowCircleRight } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Fadleft, Faddown, Fadright } from '../ut/Animation';

function Hero() {
    return (
        <>
            <div className='text-white px-4 md:px-10'>
                <div className=''>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 place-items-center min-h-[600px] w-full'>
                        <motion.div
                            variants={Fadright(0.1)}
                            initial="hidden"
                            whileInView={"visible"}
                            className='space-y-6 md:space-y-7 order-2 md:order-1 justify-between font-averia'
                        >
                            <h1 className='capitalize text-3xl md:text-4xl lg:text-5xl leading-tight'>
                                Fresh & <span className='text-orange-400'>Hot Pizza</span> 
                                <br />Delivered to Your Doorstep
                            </h1>
                            <p className='capitalize text-gray-300 text-lg'>
                                Artisanal pizzas made with premium ingredients, baked to perfection
                            </p>
                            <div className='space-y-4'>
                                <div className='flex items-center gap-4'>
                                    <div className='w-6 h-6 rounded-full bg-green-500 flex items-center justify-center'>
                                        <span className='text-white text-sm'>✓</span>
                                    </div>
                                    <span className='text-gray-300'>30-Minute Delivery Guarantee</span>
                                </div>
                                <div className='flex items-center gap-4'>
                                    <div className='w-6 h-6 rounded-full bg-green-500 flex items-center justify-center'>
                                        <span className='text-white text-sm'>✓</span>
                                    </div>
                                    <span className='text-gray-300'>100% Fresh Ingredients</span>
                                </div>
                                <div className='flex items-center gap-4'>
                                    <div className='w-6 h-6 rounded-full bg-green-500 flex items-center justify-center'>
                                        <span className='text-white text-sm'>✓</span>
                                    </div>
                                    <span className='text-gray-300'>Customize Your Toppings</span>
                                </div>
                            </div>
                            <NavLink to={'/menu'}>
                                <div className='flex items-center group cursor-pointer mt-6'>
                                    <button className='text-white text-lg md:text-xl rounded-full px-6 md:px-8 py-3 md:py-4 capitalize bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 cursor-pointer hover:scale-105 duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transition-all'>
                                        Order Now
                                        <FaArrowCircleRight size={24} className='group-hover:translate-x-2 duration-300' />
                                    </button>
                                </div>
                            </NavLink>
                        </motion.div>
                        
                        <motion.div
                            variants={Faddown(0.1)}
                            initial="hidden"
                            whileInView={"visible"}
                            className='order-1 md:order-2 relative'
                        >
                            {/* Main Pizza Image */}
                            <img 
                                src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Delicious Pizza"
                                className='w-full max-w-lg rounded-3xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-500'
                            />
                            
                            {/* Floating Badges */}
                            <div className='absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-full shadow-xl animate-pulse'>
                                <span className='font-bold text-sm md:text-base'>🔥 HOT DEAL</span>
                            </div>
                            
                            <div className='absolute -bottom-4 -left-4 bg-white text-gray-800 px-4 py-2 rounded-full shadow-xl'>
                                <span className='font-bold text-sm md:text-base'>🍕 #1 IN TOWN</span>
                            </div>
                            
                            {/* Rating Badge */}
                            <div className='absolute bottom-6 right-6 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-xl'>
                                <div className='flex items-center gap-2'>
                                    <div className='flex'>
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className='text-yellow-400'>★</span>
                                        ))}
                                    </div>
                                    <span className='font-bold'>4.8</span>
                                    <span className='text-gray-300 text-sm'>(2.5k+)</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </>
    )
}

=======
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

>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
export default Hero