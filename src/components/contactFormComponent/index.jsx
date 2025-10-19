import React from 'react'
import './contact-form.scss'
import { NavLink } from 'react-router-dom'

function ContactFormComponent() {
    return (
        <>
            <div className="contact-form-component" data-aos="fade-up">
                <div className="container-fluid">
                    <div className="row d-flex align-items-center justify-content-center">
                        <div className="col-md-6">
                            <div className="contact-img">
                                <img src="https://preview.colorlib.com/theme/fitnessclub/assets/img/gallery/contact_form.png.webp" alt="" />
                            </div>
                        </div>
                        <div className="col-md-6">
                            {/* FORMMMMMMM */}
                            <div className="container">
                                <div className="contact-form">
                                    <h2>Contact Us</h2>
                                    <form action="#" method="post">
                                        <div className="form-group">
                                            <label for="name">Full Name *</label>
                                            <input type="text" id="name" name="name" placeholder="Please Type Your Name" required />
                                        </div>
                                        <div className="form-group">
                                            <label for="email">Email *</label>
                                            <input type="email" id="email" name="email" placeholder="Enter Your Email" required />
                                        </div>
                                        <div className="form-group">
                                            <label for="phone">Phone</label>
                                            <input type="tel" id="phone" name="phone" placeholder="Enter Number Phone" />
                                        </div>
                                        <div className="form-group">
                                            <label for="services">Needed Services *</label>
                                            <select id="services" name="services" required>
                                                <option value="service1">Boxing</option>
                                                <option value="service2">Saiful Islam</option>
                                                <option value="service3">Arafath Miya</option>
                                                <option value="service4">Shakil Miya</option>
                                                <option value="service5">Tamim Sharker</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label for="message">Message</label>
                                            <textarea id="message" name="message" placeholder="Your message here..."></textarea>
                                        </div>
                                        <div className="form-group">
                                            <NavLink to={'/'}
                                                onClick={() =>
                                                    window.scrollTo({
                                                        top: 0,
                                                        behavior: 'smooth',
                                                    })
                                                }
                                                type="submit" className="submit-btn">Submit</NavLink>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default ContactFormComponent