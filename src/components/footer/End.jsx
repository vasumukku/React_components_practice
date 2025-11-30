import React from 'react'
import './end.css'

const explore =() =>{
  return(
    <div> 
      <h1 className='main-heading-Explore'>Explore options near me</h1>

      {/* option -1 */}
      <div className='options-card'>
        <p className='text-style'>Popular cuisines near me</p>
        <p className='v-icon'>v</p>
      </div>

      {/* option -2 */}
      <div className='options-card'>
        <p className='text-style'>Popular restaurant types near me</p>
        <p className='v-icon'>v</p>
      </div>

      {/* option -3 */}
      <div className='options-card'>
        <p className='text-style'>Top restaurant chains</p>
        <p className='v-icon'>v</p>
      </div>

      {/* option -4 */}
      <div className='options-card'>
        <p className='text-style'>Cities we deliver to</p>
        <p className='v-icon'>v</p>
      </div>

    </div>
  )
}

function end() {
  return (
    <div>
      {explore()}

      <div className='footer-last'>
        <hr className='footer-hr'/>
        <p className='footer-msg'>© 2024 XYZ Pvt Ltd. All rights reserved.</p>
      </div>
    </div>
  )
}

export default end
