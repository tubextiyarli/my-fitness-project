import React, { useEffect, useState } from 'react'
import './memberPage.scss'
import ContactFormComponent from '../../components/contactFormComponent'
import Footer from '../../layout/footer'
import Navbar from '../../layout/navbar'
import ToUpComponent from '../../components/toUpComponent'
import Preloader from '../../components/preloader'

function MemberPage() {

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
            <div className="memberPage-content d-flex align-items-center justify-content-center">
              <h2>New Members</h2>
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

export default MemberPage