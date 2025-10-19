import React from 'react'
import './footer.scss'
import { NavLink } from 'react-router-dom'

function Footer() {
    return (
        <>
            <footer>
                <div class="container-fluid d-flex  justify-content-center flex-column mt-5">
                    <div class="row">
                        <div class="col">
                            <h2>Company</h2>
                            <ul>
                                <li>
                                    <a href="#">About Us</a>
                                </li>
                                <li>
                                    <a href="#">Company</a>
                                </li>
                                <li>
                                    <a href="#">Press & Blog</a>
                                </li>
                                <li>
                                    <a href="#">Privacy Policy</a>
                                </li>
                            </ul>
                        </div>
                        <div class="col">
                            <h2>Open Hour</h2>
                            <ul>
                                <li>
                                    <a href="#">Monday 11am-7pm</a>
                                </li>
                                <li>
                                    <a href="#">Tuesday-Friday 11am-8pm</a>
                                </li>
                                <li>
                                    <a href="#">Saturday 10am-6pm</a>
                                </li>
                                <li>
                                    <a href="#">Sunday 11am-6pm</a>
                                </li>
                            </ul>
                        </div>
                        <div class="col">
                            <h2>Resources</h2>
                            <ul>
                                <li>
                                    <a href="#">Home Insurance</a>
                                </li>
                                <li>
                                    <a href="#">Travel Insurance</a>
                                </li>
                                <li>
                                    <a href="#">Car Insurance</a>
                                </li>
                                <li>
                                    <a href="#">Business Insurance</a>
                                </li>
                                <li>
                                    <a href="#">Heal Insurance</a>
                                </li>
                            </ul>
                        </div>
                        <div class="col mt-5">
                            <NavLink className={'becomeMemberBtn'} to={'/'}
                                onClick={() =>
                                    window.scrollTo({
                                        top: 0,
                                        behavior: 'smooth',
                                    })
                                }
                            >
                                <img src="/src/assets/images/fitnessSiteLogo.webp" alt="" />
                            </NavLink>

                            <span>GThe trade war currently ensuing between te US anfd several natxions around thdhe globe, most fiercely with.</span>
                            <div className="footer-links d-flex">
                                <NavLink className={'footerLink'} to={'/'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <i class="fa-brands fa-facebook"></i>
                                </NavLink>
                                <NavLink className={'footerLink'} to={'/'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <i class="fa-brands fa-twitter"></i>
                                </NavLink>
                                <NavLink className={'footerLink'} to={'/'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <i class="fa-solid fa-globe"></i>
                                </NavLink>
                                <NavLink className={'footerLink'} to={'/'}
                                    onClick={() =>
                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth',
                                        })
                                    }
                                >
                                    <i class="fa-brands fa-instagram"></i>
                                </NavLink>
                            </div>
                        </div>
                    </div>

                </div>
            </footer>

        </>
    )
}


export default Footer