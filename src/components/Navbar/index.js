import {IoSearchOutline, IoBagOutline} from 'react-icons/io5'
import {CgProfile} from 'react-icons/cg'

import './index.css'

function Navbar() {
  return (
    <header>
      <div className="nav">
        <input type="checkbox" id="menu-toggle" className="menu-toggle" />
        <label htmlFor="menu-toggle" className="hamburger">
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756649695/SVG_wtkcsm.png"
            alt="humber"
          />
        </label>
        <nav className="navbar-links">
          <button type="button" className="btn">
            WHICH MANUKA IS FOR ME?
          </button>
          <p>Shop</p>
          <p>Explore</p>
          <img
            className="navbar-logo"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756556368/new_zealand_honey_logo.svg_z4lyom.png"
            alt="logo"
          />
          <p>About</p>
          <p>Rewards</p>
          <p>Contact</p>
        </nav>

        <div className="navbar-icons">
          <button type="button">
            <CgProfile />
          </button>
          <button type="button">
            <IoSearchOutline />
          </button>
          <button type="button">
            <IoBagOutline />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
