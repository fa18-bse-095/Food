
import React from 'react'
import Hero from './Hero'
import Banner from './Banner'
import Whychose from './Whychose'
import Footer from './Footer'

function Home() {
  return (
 <section>
    <div className=' container '>
        <Hero/>
        <Banner/>
        <Whychose/>
        
    </div>
 </section>
  
  )
}

export default Home