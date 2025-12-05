import React, {useState} from "react";
import "./App.css";


import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Banner from "./Components/Banner";
import Whychose from "./Components/Whychose";
import About from "./Components/About";
import Footer from "./Components/Footer";
import { motion } from "framer-motion";

import { BrowserRouter,Routes,Route, Router } from 'react-router-dom';
import Home from "./Components/Home";
import Menu from "./Components/Menu";
import Al from "./Components/AI";
<<<<<<< HEAD
import Pizza from "./Components/Categories/Pizza";
import Burger from "./Components/Categories/Burger";
import Rice from "./Components/Categories/Rice";

=======
>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555



function App(){
  // const [showPopup,setShowPopup]=React.useState(false);
  // const HandlePopup=()=>{
  //   setShowPopup(true);
  // }
  
   

  
  return(
    <>
    
    
  
    {/* <Navbar/>
    <Hero/>
    <Banner/> 
    <Whychose/>
    <About/>
    <Banner/> 
    <Footer/>
    <Popup/>
    <Home/> */}
    {/* <BrowserRouter>
    <Navbar/>
    <Routes>
    <Home/>

     <Route path=" / " element={<Home/>}/>

     

    </Routes>
    
    
    </BrowserRouter> */}
    <main className="   bg-orange-950/15 overflow-hidden ">
    <BrowserRouter>
    <Navbar/>
    
    
    {/* <Popup showPopup={showPopup} setShowPopup={setShowPopup}/> */}
    
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/menu" element={<Menu/>}/>
          <Route path="/ko" element={<Banner/>}/>
<<<<<<< HEAD
          <Route path="/Pizza" element={<Pizza/>}/>
          <Route path="/Burger" element={<Burger/>}/>
          <Route path="/Rice" element={<Rice/>}/>
=======
          <Route path="/Pizza" element={<Banner/>}/>
          <Route path="/Burger" element={<Banner/>}/>
          <Route path="/Rice" element={<Banner/>}/>
>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
          <Route path="/BBQ" element={<Home/>}/>
          <Route path="/account" element={<Al/>}/>
          
          

        </Routes>
      <Footer/>
    </BrowserRouter>
    </main>

      </>
    
  )
}
export default App;