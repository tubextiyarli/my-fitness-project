import React, { useEffect, useState } from 'react'
import './contact.scss'
import ContactFormComponent from '../../components/contactFormComponent'
import Navbar from '../../layout/navbar'
import Footer from '../../layout/footer'
import ToUpComponent from '../../components/toUpComponent'
import Preloader from '../../components/preloader'

function Contact() {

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
            <div className="contact-content d-flex align-items-center justify-content-center">
              <h2>Contact Us</h2>
            </div>

            <ContactFormComponent />
            <Footer />
            <ToUpComponent />
          </>
        )
      }


    </>
  )
}

export default Contact