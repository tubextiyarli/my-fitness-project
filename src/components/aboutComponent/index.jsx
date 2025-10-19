import React, { useEffect } from 'react'
import './aboutComponent.scss'
import { NavLink } from 'react-router-dom'


function AboutComponent() {

    return (
        <>
            <section className="aboutComp" data-aos="fade-up">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 col-sm-12">
                            <div className="aboutCompImg">
                                <img src="https://preview.colorlib.com/theme/fitnessclub/assets/img/gallery/about.png.webp" alt="" />
                            </div>
                        </div>
                        <div className="aboutCompRight col-md-6 col-sm-12 d-flex justify-content-center flex-column">
                            <p>
                                <div className="line"></div>
                                ABOUT OUR GYM
                            </p>

                            <h1>SAFE BODY BUILDING PROPER SOLUTIONS THAT SAVES OUR VALUABLE TIME!</h1>

                            <span className='bold-text'>Brook presents your services with flexible, convenient and cdpose layouts. You can select your favorite layouts & elements for cular ts with unlimited ustomization possibilities. Pixel-perfect replication of the designers is intended.</span>

                            <span>Brook presents your services with flexible, convefnient and chient anipurpose layouts. You can select your favorite layouts.</span>

                            <NavLink className={'becomeMemberBtn'} to={'/memberPage'}
                                onClick={() =>
                                    window.scrollTo({
                                        top: 0,
                                        behavior: 'smooth',
                                    })
                                }
                            >
                                <span>Became a member</span>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default AboutComponent