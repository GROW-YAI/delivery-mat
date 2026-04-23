import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Contact from './components/ContactSection'
import About from './components/AboutSection'
import Features from './components/FeaturesSection'
import ShopSection from './components/ShopSection'
import BoafoWidgetInitializer from './components/BoafoWidgetInitializer'

const App = () => {
  return (
    <>
    <BoafoWidgetInitializer />
    <Navbar />
    <HeroSection />
    <About />\
    <Features />
    <ShopSection />
    <Contact />
    <Footer />

    </>
  )
}

export default App