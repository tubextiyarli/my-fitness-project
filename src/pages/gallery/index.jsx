import React, { useEffect, useState } from 'react'
import Navbar from '../../layout/navbar'
import './gallery.scss'
import GalleryComponent from '../../components/galleryComponent'
import Footer from '../../layout/footer'
import ToUpComponent from '../../components/toUpComponent'
import Preloader from '../../components/preloader'

function Gallery() {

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
            <div className="gallery-content d-flex align-items-center justify-content-center">
              <h2>Our Gallery</h2>
            </div>

            <GalleryComponent />
            <Footer />
            <ToUpComponent />
          </>
        )
      }


    </>
  )
}

export default Gallery