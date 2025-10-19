import React from 'react'
import './galleryComponent.scss'
import { NavLink } from 'react-router-dom'
import { Route, Routes } from 'react-router'


function GalleryComponent() {
    return (
        <>
            <section className="galleryComponent" data-aos="fade-up">
                <div className="container-fluid p-0">
                    <div className="row">
                        <div className="col-md-6 left-side d-flex align-items-center justify-content-center flex-column">
                            <div className="gallery-img">
                                <img src="https://preview.colorlib.com/theme/fitnessclub/assets/img/gallery/gallery1.png.webp" alt="" />
                            </div>

                            <div className="absolute-text">
                                <NavLink className={'becomeMemberBtn'} to={'/memberPage'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <i class="fa-solid fa-arrow-right"></i>
                                </NavLink>

                                <h2>Best Fitness Gallery</h2>
                                <p>Fitness,Body</p>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="gallery-col-img">
                                        <img src="https://preview.colorlib.com/theme/fitnessclub/assets/img/gallery/gallery2.png.webp" alt="" />
                                    </div>

                                </div>
                                <div className="col-md-6">
                                    <div className="gallery-col-img">
                                        <img src="https://static.toiimg.com/photo/75126749.cms" alt="" />
                                    </div>

                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="gallery-col-img">
                                        <img src="https://web-back.perfectgym.com/sites/default/files/styles/460x/public/equipment%20%286%29.jpg?itok=bC0T32-K" alt="" />
                                    </div>

                                </div>
                                <div className="col-md-6">
                                    <div className="gallery-col-img">
                                        <img src="https://img.freepik.com/free-photo/low-angle-view-unrecognizable-muscular-build-man-preparing-lifting-barbell-health-club_637285-2497.jpg" alt="" />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default GalleryComponent