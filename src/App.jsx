import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Project from './pages/Project'
import Skill from './pages/Skill'
import Footer from './components/Footer'

function App() {
  

  return (
    <>
     <Header/>
     <Navbar/>
     <Home/>
     <About/>
     <Skill/>
     <Contact/>
     <Project/>
     <Footer/>
    </>
  )
}

export default App
