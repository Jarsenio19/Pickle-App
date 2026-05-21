import React, { useEffect, useState } from 'react'
import Pickle from '../../assets/Pickle.png'
import './Header.css'
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import { Link } from 'react-router';


const Header = () => {

  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = (e) => {
    e.stopPropagation()
    setIsOpen(prev => !prev)
  }

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsOpen(false)
      setIsGenresOpen(false)
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])


  // Scroll to Registration Form
  const scrollToRegistration = () => {
    const section = document.getElementById('registration')

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
      })
    }

    setIsOpen(false)
  }


  return (
    <>
      <div className='primary-header'>
        <div className='container'>
          <div className='nav-wrapper'>
            <div className='primary-logo'>
              <Link to='/'>
                <img src={Pickle} alt="logo" />
              </Link>
            </div>

            <button
              className='mobile-nav-toggle'
              onClick={toggleMenu}
              aria-expanded={isOpen}>
              <GiHamburgerMenu className='hamburger-icon' />
            </button>

            <nav className={`primary-navigation ${isOpen ? 'active' : ''}`}>
              <ul role='' id='primary-navigation'>
                <li><button onClick={scrollToRegistration}>BOOK NOW</button></li>
                <li>SERVICE</li>
                <li>PORTFOLIO</li>
                <li>CONTACT US</li>
              </ul>
            </nav>

          </div>
        </div>
      </div>
    </>
  )
}

export default Header