// import { useState } from 'react'
import './App.css'
import Features from './components/Features'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Pricing from './components/Pricing'
import Testmonials from './components/Testmonials'

function App() {
  

  return (
    <>
    <div className='min-h-screen text-white overflow-hidden bg-slate-950 '>
         <Navbar/>
         <Hero/>
         <Features/>
         <Pricing/>
         <Testmonials/>
         <Footer/>
    </div>
    </>
  )
}

export default App
