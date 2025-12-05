<<<<<<< HEAD
import React from 'react'
import { FaBus } from "react-icons/fa";
import { motion } from 'framer-motion'
import { Fadleft, Fadright,Faddown,Fadup } from '../ut/Animation'

function Whychose() {
  return (
   <>
   <footer className=' container'>
    <div className='py-14 sm:py-28  text-white font-bold '>
    <div className=''>
        <motion.h1
        variants={Faddown(0.1)}
                            initial="hidden"
                            whileInView={"visible"}
         className='capitalize text-center pb-16 tracking-wide font-bold text-5xl'> why choose us</motion.h1>
        {/* CARD SECTION */}
        <div>
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-14 sm:gap-4'>
            <motion.div
            variants={Fadright(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                Our expert chefs bring you flavors that excite your taste buds and leave lasting memories.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-red-600 text-4xl ' />
                
                </p>

            </motion.div>
            <motion.div
            variants={Fadup(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                We use only the finest, farm-fresh ingredients to ensure quality in every bite.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-blue-600- text-4xl ' />
                
                </p>
                
            </motion.div>
            <motion.div
            variants={Fadup(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
            
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                We treat you like family, ensuring impeccable service that makes you feel at home.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-red-600 text-4xl ' />
                
                </p>
                
            </motion.div>
            <motion.div
            variants={Fadleft(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
            
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                Easy to find, easy to love! Join us for an experience you won’t forget.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-gray-100 text-4xl ' />
                
                </p>
                
            </motion.div>

            </div>
        </div>
    </div>

    </div>
    </footer>
   </>
  )
}
=======
import React from 'react'
import { FaBus } from "react-icons/fa";
import { motion } from 'framer-motion'
import { Fadleft, Fadright,Faddown,Fadup } from '../ut/Animation'

function Whychose() {
  return (
   <>
   <footer className=' container'>
    <div className='py-14 sm:py-28  text-white font-bold '>
    <div className=''>
        <motion.h1
        variants={Faddown(0.1)}
                            initial="hidden"
                            whileInView={"visible"}
         className='capitalize text-center pb-16 tracking-wide font-bold text-5xl'> why choose us</motion.h1>
        {/* CARD SECTION */}
        <div>
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-14 sm:gap-4'>
            <motion.div
            variants={Fadright(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                Our expert chefs bring you flavors that excite your taste buds and leave lasting memories.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-red-600 text-4xl ' />
                
                </p>

            </motion.div>
            <motion.div
            variants={Fadup(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                We use only the finest, farm-fresh ingredients to ensure quality in every bite.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-blue-600- text-4xl ' />
                
                </p>
                
            </motion.div>
            <motion.div
            variants={Fadup(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
            
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                We treat you like family, ensuring impeccable service that makes you feel at home.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-red-600 text-4xl ' />
                
                </p>
                
            </motion.div>
            <motion.div
            variants={Fadleft(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
            
             className='text-center flex justify-center items-center flex-col gap-1 px-7'>
                <p>
                Easy to find, easy to love! Join us for an experience you won’t forget.
                </p>
                <p className='text-5xl rotate-90 text-green-500 text-center'>....</p>
                <p> <FaBus  className='fill-gray-100 text-4xl ' />
                
                </p>
                
            </motion.div>

            </div>
        </div>
    </div>

    </div>
    </footer>
   </>
  )
}
>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
 export default Whychose