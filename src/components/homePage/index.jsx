import React, { useEffect } from 'react'
import './homepageComponent.scss'
import { NavLink } from 'react-router-dom'
import { Route, Routes } from 'react-router'
import Aos from 'aos'

function HomepageComponent() {
    useEffect(() => {
        Aos.init({
            duration: 700,
            easing: "ease-out-cubic",
        });
    }, []);

    return (
        <>

            <section className="home">
                <div className="container">
                    <div data-aos="fade-right">
                        <div className="row">
                            <div className="col-md-6 col-sm-12">
                                <p>
                                    <div className="line"></div>
                                    with patrick potter
                                </p>

                                <h1>build perfect body shape for good and healthy life</h1>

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

                </div>
            </section>

        </>
    )
}

export default HomepageComponent