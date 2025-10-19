import React from 'react'
import './feedback.scss'
import FeedbackSlider from '../feedback-slider'

function Feedback() {
    return (
        <>
            <section className="feedback">
                <div className="container">
                    <div className="row">

                        <p>
                            <div className="line"></div>
                            CLIENT FEEDBACK
                        </p>

                        <h2>WHAT OUR CLIENT THINK ABOUT OUR GYM</h2>
                        <div className="col-md-5 col-sm-12" data-aos="fade-right">
                            <div className="feedback-img">
                                <img src="https://preview.colorlib.com/theme/fitnessclub/assets/img/gallery/about2.png.webp" alt="" />
                            </div>
                        </div>
                        <div className="col-md-7 col-sm-12 p-5" data-aos="fade-left">

                            <FeedbackSlider />

                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Feedback