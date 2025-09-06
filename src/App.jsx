import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Myself from './Components/Myself/Myself'
import AboutMe from './Components/AboutMe/AboutMe'
import Skill from './Components/Skill/Skill'
import Education from './Components/Education/Education'
import ContactMe from './Components/ContactMe/ContactMe'
import Footer from './Components/Footer/Footer'

function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Myself></Myself>
      <AboutMe></AboutMe>
      <Skill></Skill>
      <Education></Education>
      <ContactMe></ContactMe>
      <Footer></Footer>
    </div>
  )
}

export default App
