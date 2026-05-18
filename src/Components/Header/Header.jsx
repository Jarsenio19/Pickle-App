import React from 'react'
import Pickle from '../../assets/Pickle.png'
import './Header.css'

const Header = () => {
  return (
    <div className='Primary-Header'>

      <div className='Primary-Logo'>
        <img src={Pickle} alt="logo" />
      </div>

      <nav className='Primary-Navigation'>
        <ul>
          <li>Home</li>
          <li>Service</li>
          <li>Portfolio</li>
          <li>Contuct Us</li>
        </ul>

      </nav>

    </div>
  )
}

export default Header