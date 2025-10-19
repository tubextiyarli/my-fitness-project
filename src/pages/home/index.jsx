import React, { useEffect, useState } from 'react'
import './home.scss'
import Navbar from '../../layout/navbar'
import HomepageComponent from '../../components/homePage'
import Footer from '../../layout/footer'
import AboutComponent from '../../components/aboutComponent'
import ServiceComponent from '../../components/serviceComponent'
import Feedback from '../../components/feedbackComponent'
import GalleryComponent from '../../components/galleryComponent'
import Trainers from '../../components/trainersComponent'
import Membership from '../../components/membershipComponent'
import ContactFormComponent from '../../components/contactFormComponent'
import ToUpBtn from '../../components/toUpComponent'
import ToUpComponent from '../../components/toUpComponent'
import Preloader from '../../components/preloader'

function Home() {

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
                        <HomepageComponent />
                        <AboutComponent />
                        <ServiceComponent />
                        <Feedback />
                        <GalleryComponent />
                        <Trainers />
                        <Membership />
                        <ContactFormComponent />
                        <Footer />
                        <ToUpComponent />
                    </>
                )
            }

        </>
    )
}

export default Home