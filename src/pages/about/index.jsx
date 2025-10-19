import React, { useEffect, useState } from 'react'
import AboutComponent from '../../components/aboutComponent'
import './about.scss'
import GalleryComponent from '../../components/galleryComponent'
import Feedback from '../../components/feedbackComponent'
import Trainers from '../../components/trainersComponent'
import Membership from '../../components/membershipComponent'
import { Route, Routes } from 'react-router'
import Navbar from '../../layout/navbar'
import Footer from '../../layout/footer'
import ToUpComponent from '../../components/toUpComponent'
import Preloader from '../../components/preloader'

function About() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <>

      {
        loading ? (
          <Preloader />
        ) : (
          <>
            <Navbar />

            <div className="about-content d-flex align-items-center justify-content-center">
              <h2>About Us</h2>
            </div>

            <AboutComponent />
            <GalleryComponent />
            <Feedback />
            <Trainers />
            <Membership />
            <Footer />
            <ToUpComponent />
          </>
        )
      }


    </>
  )
}

export default About