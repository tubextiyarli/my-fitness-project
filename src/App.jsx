import React, { useEffect, useState } from 'react'
import Navbar from './layout/navbar'
import Footer from './layout/footer'
import Home from './pages/home'
import About from './pages/about'
import Services from './pages/services'
import Contact from './pages/contact'
import Gallery from './pages/gallery'
import MemberPage from './pages/memberPage'
import { Route, Routes } from 'react-router'
import './App.css'
import "aos/dist/aos.css";

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/memberpage' element={<MemberPage />} />
      </Routes>

    </>
  )
}

export default App