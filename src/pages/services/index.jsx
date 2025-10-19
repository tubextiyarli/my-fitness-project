import React, { useEffect, useState } from 'react'
import './services.scss'
import ServiceComponent from '../../components/serviceComponent'
import Navbar from '../../layout/navbar'
import Footer from '../../layout/footer'
import ToUpComponent from '../../components/toUpComponent'
import Preloader from '../../components/preloader'

function Services() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Yükləmə prosesinin simulyasiyası
    setTimeout(() => {
      setLoading(false);
    }, 1000); // 1 saniyəlik gecikmə
  }, []);

  return (
    <>

      {
        loading ? (
          <Preloader />
        ) : (
          <>
            <Navbar />
            <div className="services-content d-flex align-items-center justify-content-center">
              <h2>Our Services</h2>
            </div>

            <ServiceComponent />
            <Footer />
            <ToUpComponent />
          </>
        )
      }


    </>
  )
}

export default Services