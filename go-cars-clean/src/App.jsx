import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServicesSection from './components/ServicesSection'
import VehicleCategories from './components/VehicleCategories'
import ContactSection from './components/ContactSection'
import LegalPolicies from './components/LegalPolicies'
import Footer from './components/Footer'

function App() {
  

  return (
    <>
      <Navbar/>
      <Hero/>
      <ServicesSection/>
      <VehicleCategories/>
      <ContactSection/>
      <LegalPolicies/>
      <Footer/>
    </>
  )
}

export default App
