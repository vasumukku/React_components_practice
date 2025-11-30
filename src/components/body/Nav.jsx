import React from 'react'
import './nav.css'



const logimg = () => {
  return (
    <div>
      <img  className="nav-logo-style" src="https://t4.ftcdn.net/jpg/05/48/62/95/360_F_548629586_cDOlrTXotOkYIENXcXBQ1CaGg5W4yK00.jpg" alt="nav logo" />
    </div>
  )
}

const searchimg = () => {
    return (
        <div >
            <ul className='nav-options'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Cart</li> 
            </ul>
        </div>
    )
}

function nav() {
  return (
    <div className='navbar-page'>
        {logimg()}
        {searchimg()}
    </div>
  )
}

export default nav
