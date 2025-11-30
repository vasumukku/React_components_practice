import React from 'react'
import './marque.css'
const  Marques = () => {
  return (
    
    <div className='foodbannerdiv'>
      {/* <h1>Inspiration for your first order</h1> */}
      
      <div className='foodbanneritems'>
        <img className='foodbanner' src="https://b.zmtcdn.com/data/o2_assets/8dc39742916ddc369ebeb91928391b931632716660.png" alt="cart" />
        <h1 className='food-item-name'>Dosa</h1>
      </div>

      <div className='foodbanneritems'>
        <img className='foodbanner' src="https://b.zmtcdn.com/data/dish_images/d9766dd91cd75416f4f65cf286ca84331634805483.png" alt="cart" />
        <h1 className='food-item-name'>idly</h1>
      </div>

      <div className='foodbanneritems'>
        <img className='foodbanner' src="https://b.zmtcdn.com/data/o2_assets/fc641efbb73b10484257f295ef0b9b981634401116.png" alt="cart" />
        <h1 className='food-item-name'>Sandwitch</h1>
      </div>

      <div className='foodbanneritems'>
        <img className='foodbannercoffe' src="https://b.zmtcdn.com/data/o2_assets/09a9b82b5bdda939b78f3daeb6c3911c1676032839.png" alt="cart" />
        <h1 className='food-item-name'>Coffee</h1>
      </div>

      <div className='foodbanneritems'>
        <img className='foodbanner' src="https://b.zmtcdn.com/data/o2_assets/52eb9796bb9bcf0eba64c643349e97211634401116.png" alt="cart" />
        <h1 className='food-item-name'>Thali</h1>
      </div>

      <div className='foodbanneritems'>
        <img className='foodbanner' src="https://b.zmtcdn.com/data/o2_assets/d0bd7c9405ac87f6aa65e31fe55800941632716575.png" alt="cart" />
        <h1 className='food-item-name'>Piza</h1>
      </div>


      <hr />
      
    </div>
  ) 
}
export default Marques