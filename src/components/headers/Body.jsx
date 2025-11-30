import React from 'react'
import './body.css'
import Marques from './Marque'
import Cards from './cards.jsx'




function Body() {
  return (
    <div>
      <h1 className='marques-msg'>What's on your mind?</h1>
      <Marques/>
      <h1 className='marques-msg'>Food Delivery Restaurants in Bengaluru</h1>
      <Cards/>
    </div>
  )
}

export default Body
