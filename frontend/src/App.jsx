import React from "react"
import './App.css'
import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import AboutUs from "./components/About"
import VolunteerForm from "./components/VolunteerForm"
import Footer from './components/Footer';
import InternInsights from "./components/Intern"

function App() {
 
  return (
    <div className="App">
      <Header />     
      <HeroSection/>
      <AboutUs />
      <VolunteerForm/>
      <InternInsights/>
      <Footer />
    </div>
  )
}

export default App
