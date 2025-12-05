<<<<<<< HEAD
import React from 'react'
import { FaArrowCircleRight } from "react-icons/fa";
import straw from "../Asets/piz.jpg"
import kila from "../Asets/piza1.webp"
import nat from "../Asets/pizza.jpg"
import apple from "../Asets/pizzzz.jpg"
import { motion } from 'framer-motion'
import { Fadleft, Fadright,Faddown,Fadup } from '../ut/Animation'

function Banner() {
    return (
        <div className='container text-white font-bold relative p-4 py-10 '>
            <div className=' -top-10'>
                <motion.h1
                    variants={Fadup(0.1)}
                    initial="hidden"
                    whileInView={"visible"}
                    className='  capitalize text-center  font-bold text-5xl justify-center font-averia text-primary  '>taste the healthy difference</motion.h1>
            </div>
            <div className='space-y-10'>
                {/* <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 py-10'></div> */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-32'>

                    <div>
                        <p className='font-bold text-justify'>

                        Craving the ultimate pizza experience? At Fayaz Ahmad Foods, we bring you freshly baked, mouthwatering pizzas made with love and the finest ingredients!


                        </p>
                    </div>
                    <div></div>

                </div>
                <div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 py-10 relative'>
                        <div ><img src={nat} className='max-w-[110px] rounded-md '></img> </div>
                        <div>
                            <p className='font-bold text-justify'>

                                Juicy, flavorful, and grilled to perfection! Our signature burgers are made with 100% fresh beef, loaded with premium toppings, and served on a toasty, buttery bun. Every bite is an explosion of flavor!


                            </p>
                        </div>


                    </div>
                </div>
                <div className='flex justify-center mt-10 sm:mt-14'>
                    <button className='text-white text-xl  rounded-md p-2 capitalize bg-pink-600 cursor-pointer'>check your plain menu </button>
                    <FaArrowCircleRight size={30} className='fill-red-600 inline-block hover:!translate-x-3 duration-200 p-2 h-[40px] w-[40px]  text-white' />
                </div>

            </div>
            {/* <div className='absolute top-5 -left-16 sm:bottom-0 sm:left-0 opacity-50 sm:opacity-100 px-3 '></div> */}
            <div className='absolute top-24 -left-16 sm:bottom-0 sm:left-3 opacity-50 sm:opacity-100 '>
                <img src={straw} className='max-w-[100px] rounded-lg' ></img>
            </div>
            <div className='absolute top-32 -right-16 sm:bottom-0 sm:right-4 opacity-50 sm:opacity-100 sm:pt-20'>
                <img src={kila} className='max-w-[100px] rounded-lg'></img>
            </div>
            <div className='absolute sm:right-0 bottom-2 -right-14 '>
                <img src={apple} className='max-w-[120px] rounded-md'></img>
            </div>
        </div>
    )
}

=======
import React from 'react'
import { FaArrowCircleRight } from "react-icons/fa";
import straw from "../Asets/piz.jpg"
import kila from "../Asets/piza1.webp"
import nat from "../Asets/pizza.jpg"
import apple from "../Asets/pizzzz.jpg"
import { motion } from 'framer-motion'
import { Fadleft, Fadright,Faddown,Fadup } from '../ut/Animation'

function Banner() {
    return (
        <div className='container text-white font-bold relative p-4 py-10 '>
            <div className=' -top-10'>
                <motion.h1
                    variants={Fadup(0.1)}
                    initial="hidden"
                    whileInView={"visible"}
                    className='  capitalize text-center  font-bold text-5xl justify-center font-averia text-primary  '>taste the healthy difference</motion.h1>
            </div>
            <div className='space-y-10'>
                {/* <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 py-10'></div> */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-32'>

                    <div>
                        <p className='font-bold text-justify'>

                        Craving the ultimate pizza experience? At Fayaz Ahmad Foods, we bring you freshly baked, mouthwatering pizzas made with love and the finest ingredients!


                        </p>
                    </div>
                    <div></div>

                </div>
                <div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 py-10 relative'>
                        <div ><img src={nat} className='max-w-[110px] rounded-md '></img> </div>
                        <div>
                            <p className='font-bold text-justify'>

                                Juicy, flavorful, and grilled to perfection! Our signature burgers are made with 100% fresh beef, loaded with premium toppings, and served on a toasty, buttery bun. Every bite is an explosion of flavor!


                            </p>
                        </div>


                    </div>
                </div>
                <div className='flex justify-center mt-10 sm:mt-14'>
                    <button className='text-white text-xl  rounded-md p-2 capitalize bg-pink-600 cursor-pointer'>check your plain menu </button>
                    <FaArrowCircleRight size={30} className='fill-red-600 inline-block hover:!translate-x-3 duration-200 p-2 h-[40px] w-[40px]  text-white' />
                </div>

            </div>
            {/* <div className='absolute top-5 -left-16 sm:bottom-0 sm:left-0 opacity-50 sm:opacity-100 px-3 '></div> */}
            <div className='absolute top-24 -left-16 sm:bottom-0 sm:left-3 opacity-50 sm:opacity-100 '>
                <img src={straw} className='max-w-[100px] rounded-lg' ></img>
            </div>
            <div className='absolute top-32 -right-16 sm:bottom-0 sm:right-4 opacity-50 sm:opacity-100 sm:pt-20'>
                <img src={kila} className='max-w-[100px] rounded-lg'></img>
            </div>
            <div className='absolute sm:right-0 bottom-2 -right-14 '>
                <img src={apple} className='max-w-[120px] rounded-md'></img>
            </div>
        </div>
    )
}

>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
export default Banner