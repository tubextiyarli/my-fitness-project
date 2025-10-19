import React, { useState } from 'react'
import './navbar.scss'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {

  const [click, setClick] = useState(false);

  const handleClick = () => {
    setClick(!click);
  };

  return (

    <>

      <div className="navbar container-fluid fixed-top">

        <NavLink className="logo" to={'/'}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
        >
          <img src="/src/assets/images/fitnessSiteLogo.webp" alt="" />
        </NavLink>

        <ul className="menu d-flex">
          <NavLink className={'nav-link'} to={'/'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            style={({ isActive }) => {
              return isActive ? { color: "#ff1313" } : {};
            }}>Home</NavLink>

          <NavLink className={'nav-link'} to={'/about'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            style={({ isActive }) => {
              return isActive ? { color: "#ff1313" } : {};
            }}>About</NavLink>

          <NavLink className={'nav-link'} to={'/services'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            style={({ isActive }) => {
              return isActive ? { color: "#ff1313" } : {};
            }}>Services</NavLink>

          <NavLink className={'nav-link'} to={'/gallery'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            style={({ isActive }) => {
              return isActive ? { color: "#ff1313" } : {};
            }}>Gallery</NavLink>

          <NavLink className={'nav-link'} to={'/contact'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            style={({ isActive }) => {
              return isActive ? { color: "#ff1313" } : {};
            }}>Contact</NavLink>

        </ul>



        <div className="member-section">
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

        <button className="mobile-menu-btn" onClick={handleClick}>
          <i class="fa-solid fa-bars"></i>
        </button>



      </div>

      <div className={click ? "mobile-menu active" : "mobile-menu"}>
        <button className="mobile-menu-btn" onClick={handleClick}>
          <i class="fa-solid fa-circle-xmark"></i>
        </button>

        <div className="mobile-nav-links">
          <NavLink className={'nav-link'} to={'/'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >Home</NavLink>
          <NavLink className={'nav-link'} to={'/about'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >About</NavLink>
          <NavLink className={'nav-link'} to={'/services'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >Services</NavLink>
          <NavLink className={'nav-link'} to={'/gallery'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >Gallery</NavLink>
          <NavLink className={'nav-link'} to={'/contact'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >Contact</NavLink>

          <NavLink className={'nav-link'} to={'/memberPage'}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >
            Become a Member
          </NavLink>
        </div>
      </div>

    </>
  )
}

export default Navbar