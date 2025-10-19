import React from 'react'
import { NavLink } from 'react-router-dom'
import './membership.scss'
import { Route, Routes } from 'react-router'


function Membership() {
    return (
        <>
            <div className="membership">
                <div className="container">
                    <div className="row d-flex align-items-center">
                        <div className="col-md-6 col-sm-12">
                            <h2>April membership offer available Now</h2>
                        </div>
                        <div className="col-md-6 col-sm-12 d-flex justify-content-end">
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
                </div>
            </div>

        </>
    )
}

export default Membership