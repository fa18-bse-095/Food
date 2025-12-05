<<<<<<< HEAD


import React from 'react';
// import { motion } from 'framer-motion';
// import { Fadleft, Fadup } from '../../utility/Animation';
// import Banner2 from '../Banner/Banner2';
import { FaShoppingCart } from 'react-icons/fa';
import Fruit1 from "../Asets/piz.jpg";
import Fruit2 from "../Asets/piza1.webp";
import Fruit3 from "../Asets/pizzaa.png";
import Fruit4 from "../Asets/pizzaa.png";
import Fruit5 from "../Asets/pizzzz.jpg";
import Fruit6 from "../Asets/piz.jpg";
import Fruit7 from "../Asets/pizzaaaa.png";
import Fruit8 from "../Asets/piz.jpg";


const MenuData = [
  { id: 1, title: "italian Pizza ", price: "1kg: $2.00", img: Fruit1, delay: 0.3 },
  { id: 2, title: "FRench pizza", price: "1kg: $3.00", img: Fruit2, delay: 0.4 },
  { id: 3, title: "nj", price: " 1kg: $4.00", img: Fruit3, delay: 0.5 },
  { id: 4, title: "Orange", price: "1kg: $5.00", img: Fruit4, delay: 0.6 },
  { id: 5, title: "Banana", price: " 1 Dozen: $1.50", img: Fruit5, delay: 0.7 },
  { id: 6, title: "Grapes", price: "1kg: $2.50", img: Fruit6, delay: 0.8 },
  { id: 7, title: "Peach", price: "1kg: $3.20", img: Fruit7, delay: 0.9 },
  { id: 8, title: "Watermelon", price: " 1kg:$4.50", img: Fruit8, delay: 1.0 },
];

const Menu = ({ addToCart }) => {
  return (
    <>
      <div className="container pt-12 pb-20">
        <h1
        //   variants={Fadup(0)}
        //   initial="hidden"
        //   whileInView={"visible"}
          className="text-3xl font-bold uppercase text-center pb-10 text-primary"
        >
          Our Menu
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {MenuData.map((item) => (
            <div
            //   key={item.id}
            //   variants={Fadleft(item.delay)}
            //   initial="hidden"
            //   whileInView={"visible"}
            //   whileHover={{ scale: 1.05 }}
              className="bg-gray-700/40 text-white rounded-3xl p-2 shadow-md flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-[60px]  scale-110 transform -translate-y-6"
              />
              <h1 className="text-lg font-semibold">{item.title}</h1>
              <p className="text-lg font-semibold text-secondary">{item.price}</p>
              <button
                onClick={() => addToCart(item.title)}
                className="mt-4 bg-green-500 text-white py-1 px-3 rounded-lg flex items-center gap-2 hover:bg-green-600"
              >
                <FaShoppingCart /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* <Banner2 /> */}
    </>
  );
};

export default Menu;
=======


import React from 'react';
// import { motion } from 'framer-motion';
// import { Fadleft, Fadup } from '../../utility/Animation';
// import Banner2 from '../Banner/Banner2';
import { FaShoppingCart } from 'react-icons/fa';
import Fruit1 from "../Asets/piz.jpg";
import Fruit2 from "../Asets/piza1.webp";
import Fruit3 from "../Asets/pizzaa.png";
import Fruit4 from "../Asets/pizzaa.png";
import Fruit5 from "../Asets/pizzzz.jpg";
import Fruit6 from "../Asets/piz.jpg";
import Fruit7 from "../Asets/pizzaaaa.png";
import Fruit8 from "../Asets/piz.jpg";


const MenuData = [
  { id: 1, title: "italian Pizza ", price: "1kg: $2.00", img: Fruit1, delay: 0.3 },
  { id: 2, title: "FRench pizza", price: "1kg: $3.00", img: Fruit2, delay: 0.4 },
  { id: 3, title: "nj", price: " 1kg: $4.00", img: Fruit3, delay: 0.5 },
  { id: 4, title: "Orange", price: "1kg: $5.00", img: Fruit4, delay: 0.6 },
  { id: 5, title: "Banana", price: " 1 Dozen: $1.50", img: Fruit5, delay: 0.7 },
  { id: 6, title: "Grapes", price: "1kg: $2.50", img: Fruit6, delay: 0.8 },
  { id: 7, title: "Peach", price: "1kg: $3.20", img: Fruit7, delay: 0.9 },
  { id: 8, title: "Watermelon", price: " 1kg:$4.50", img: Fruit8, delay: 1.0 },
];

const Menu = ({ addToCart }) => {
  return (
    <>
      <div className="container pt-12 pb-20">
        <h1
        //   variants={Fadup(0)}
        //   initial="hidden"
        //   whileInView={"visible"}
          className="text-3xl font-bold uppercase text-center pb-10 text-primary"
        >
          Our Menu
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {MenuData.map((item) => (
            <div
            //   key={item.id}
            //   variants={Fadleft(item.delay)}
            //   initial="hidden"
            //   whileInView={"visible"}
            //   whileHover={{ scale: 1.05 }}
              className="bg-gray-700/40 text-white rounded-3xl p-2 shadow-md flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-[60px]  scale-110 transform -translate-y-6"
              />
              <h1 className="text-lg font-semibold">{item.title}</h1>
              <p className="text-lg font-semibold text-secondary">{item.price}</p>
              <button
                onClick={() => addToCart(item.title)}
                className="mt-4 bg-green-500 text-white py-1 px-3 rounded-lg flex items-center gap-2 hover:bg-green-600"
              >
                <FaShoppingCart /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* <Banner2 /> */}
    </>
  );
};

export default Menu;
>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
