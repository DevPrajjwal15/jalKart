import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyJalKart from './components/WhyJalKart'
import Partners from './components/Partners'
import Testimonials from './components/Testimonials'
import About from './components/About'
import DownloadCTA from './components/DownloadCTA'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
    <Navbar />
    <Hero />
    <About />
    <WhyJalKart />
    <Partners />
    <Testimonials />
    <DownloadCTA />
    <Footer />
    </>
  )
}

export default App
