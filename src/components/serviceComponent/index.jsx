import React from 'react'
import './serviceComp.scss'
import { NavLink } from 'react-router-dom'
import { Route, Routes } from 'react-router'


function ServiceComponent() {
    return (
        <>
            <section className='service' data-aos="fade-up">
                <div className="container">
                    <p>
                        <div className="line"></div>
                        OUR SERVICES FOR YOU
                    </p>

                    <div className="row mb-5">
                        <div className="col-md-6">
                            <h2>PUSH YOUR LIMITS FORWARD WE OFFER TO YOU</h2>
                        </div>
                        <div className="col-md-6 d-flex align-items-center justify-content-end">
                            <NavLink className={'becomeMemberBtn'} to={'/memberPage'}
                                onClick={() =>
                                    window.scrollTo({
                                        top: 0,
                                        behavior: 'smooth',
                                    })
                                }
                            >
                                <span>more services</span>
                            </NavLink>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className="service-card d-flex align-items-center justify-content-center flex-column">
                                <i class="fa-solid fa-dumbbell"></i>
                                <h3 className="card-title">QUALITY EQUIPMENT</h3>
                                <p className="card-text text-center">The sea freight service has grown consider ably in recent years. We spend timetting to kn.</p>
                                <NavLink className={'becomeMemberBtn serviceBtn'} to={'/memberPage'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <span>discover more about us</span>
                                    {/* <i class="fa-solid fa-arrow-right"></i> */}
                                </NavLink>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className="service-card d-flex align-items-center justify-content-center flex-column">
                                <i class="fa-solid fa-dumbbell"></i>
                                <h3 className="card-title">HEALTH CARING</h3>
                                <p className="card-text text-center">The sea freight service has grown consider ably in recent years. We spend timetting to kn.</p>
                                <NavLink className={'becomeMemberBtn serviceBtn'} to={'/memberPage'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <span>discover more about us</span>
                                    {/* <i class="fa-solid fa-arrow-right"></i> */}
                                </NavLink>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className="service-card d-flex align-items-center justify-content-center flex-column">
                                <i class="fa-solid fa-dumbbell"></i>
                                <h3 className="card-title">GYM STRATEGIES</h3>
                                <p className="card-text text-center">The sea freight service has grown consider ably in recent years. We spend timetting to kn.</p>
                                <NavLink className={'becomeMemberBtn serviceBtn'} to={'/memberPage'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <span>discover more about us</span>
                                    {/* <i class="fa-solid fa-arrow-right"></i> */}
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default ServiceComponent