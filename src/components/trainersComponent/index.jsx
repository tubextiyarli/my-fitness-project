import React from 'react'
import './trainer.scss'
import { NavLink } from 'react-router-dom'

function Trainers() {
    return (
        <>
            <div className="trainers" data-aos="fade-up">
                <div className="container">
                    <p>
                        <div className="line"></div>
                        ABOUT OUR GYM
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

                    <div className="row d-flex align-items-center justify-content-center">
                        <div className="col-lg-4 col-md-4 col-sm-12 trainerCard d-flex align-items-end justify-content-center">
                            <div className="card-text">
                                <p>
                                    <div className="line"></div>
                                    Creative derector
                                </p>

                                <h2>Jhon Sunsaev</h2>

                                <div className="social-icons">
                                    <i class="fa-brands fa-facebook"></i>
                                    <i class="fa-brands fa-twitter"></i>
                                    <i class="fa-solid fa-globe"></i>
                                    <i class="fa-brands fa-instagram"></i>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12 trainerCard d-flex align-items-end justify-content-center">
                            <div className="card-text">
                                <p>
                                    <div className="line"></div>
                                    Creative derector
                                </p>

                                <h2>Jhon Sunsaev</h2>

                                <div className="social-icons">
                                    <i class="fa-brands fa-facebook"></i>
                                    <i class="fa-brands fa-twitter"></i>
                                    <i class="fa-solid fa-globe"></i>
                                    <i class="fa-brands fa-instagram"></i>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12 trainerCard d-flex align-items-end justify-content-center">
                            <div className="card-text">
                                <p>
                                    <div className="line"></div>
                                    Creative derector
                                </p>

                                <h2>Jhon Sunsaev</h2>

                                <div className="social-icons">
                                    <i class="fa-brands fa-facebook"></i>
                                    <i class="fa-brands fa-twitter"></i>
                                    <i class="fa-solid fa-globe"></i>
                                    <i class="fa-brands fa-instagram"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Trainers