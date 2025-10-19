import React, { useEffect, useState } from 'react'
import './toUp.scss'
import { NavLink } from 'react-router-dom'

function ToUpComponent() {

  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {
        showButton && (
          <NavLink className={'toUpBtn'} to=''
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
          >
            <i class="fa-solid fa-turn-up"></i>
          </NavLink>
        )
      }


    </>
  )
}

export default ToUpComponent