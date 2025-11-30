import React from "react";
import "./cards.css";

const cards = () => {
  return (
    <div className="resturant-cars">
      {/* card-1 */}
      <div className="card-container">
        <img
          className="card-images"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/eldqxzmdmcffj677tlhe"
          alt=""
        />
        <div className="card-details">
          <div>
            <h1 className="hotelname">Hotel Temple In</h1>
            <p className="cuisine-name">
              Chinese, South Indian,
              <br /> Biryani Thillai Nagar
            </p>
          </div>
          <div>
            <h1 className="rating">4.1 *</h1>
            <p className="meal-price-msg">₹200 for one</p>
            <p className="delivery-time-style">30 mins</p>
          </div>
        </div>
      </div>

      {/* card-2 */}
      <div className="card-container">
        <img
          className="card-images"
          src="https://b.zmtcdn.com/data/pictures/9/53219/69d9b22bd26ffb250618d4201f2a53cc_o2_featured_v2.jpg"
          alt=""
        />
        <div className="card-details">
          <div>
            <h1 className="hotelname">Anand Sweets And Savouries</h1>
            <p className="cuisine-name">
              Chinese, South Indian,
              <br /> Biryani Thillai Nagar
            </p>
          </div>
          <div>
            <h1 className="rating">4.1 *</h1>
            <p className="meal-price-msg">₹600 for one</p>
            <p className="delivery-time-style">10 mins</p>
          </div>
        </div>
      </div>

      {/* card-3 */}
      <div className="card-container">
        <img
          className="card-images"
          src="https://b.zmtcdn.com/data/pictures/1/50471/b2545c6ea5eff14b2aaf9b09760e795a_o2_featured_v2.jpg"
          alt=""
        />
        <div className="card-details">
          <div>
            <h1 className="hotelname">Empire Restaurant</h1>
            <p className="cuisine-name">
              Chinese, South Indian,
              <br /> Biryani Thillai Nagar{" "}
            </p>
          </div>
          <div>
            <h1 className="rating">4.1 *</h1>
            <p className="meal-price-msg">₹200 for one</p>
            <p className="delivery-time-style">30 mins</p>
          </div>
        </div>
      </div>

      {/* card-4 */}
      <div className="card-container">
        <img
          className="card-images"
          src="https://b.zmtcdn.com/data/pictures/9/50709/8f5b3a9879686169a2a739f088b65f1f_o2_featured_v2.jpg"
          alt=""
        />
        <div className="card-details">
          <div>
            <h1 className="hotelname">Nagarjuna - Since 1984</h1>
            <p className="cuisine-name">
              {" "}
              South Indian,
              <br /> Andhra Biryani Thillai Nagar
            </p>
          </div>
          <div>
            <h1 className="rating">4.1 *</h1>
            <p className="meal-price-msg">₹200 for one</p>
            <p className="delivery-time-style">30 mins</p>
          </div>
        </div>
      </div>

      {/* card-5 */}
      <div className="card-container">
        <img
          className="card-images"
          src="https://b.zmtcdn.com/data/pictures/4/19013314/bee45abdd3c8dfae8813db98898d11c5_o2_featured_v2.jpg"
          alt=""
        />
        <div className="card-details">
          <div>
            <h1 className="hotelname">Starbucks Coffee</h1>
            <p className="cuisine-name">
              Cafe, Coffee, Desserts, <br />
              Beverages{" "}
            </p>
          </div>
          <div>
            <h1 className="rating">4.4 *</h1>
            <p className="meal-price-msg">₹400 for one</p>
            <p className="delivery-time-style">30 mins</p>
          </div>
        </div>
      </div>

      {/* card-6 */}
      <div className="card-container">
        <img
          className="card-images"
          src="https://b.zmtcdn.com/data/pictures/8/19813448/68b757e3d05955596a241d2a4984d144_o2_featured_v2.jpg"
          alt=""
        />
        <div className="card-details">
          <div>
            <h1 className="hotelname">The Good Bowl</h1>
            <p className="cuisine-name">
              Biryani, North Indian, Pastas, Punjabi,
              <br />
              Desserts, Beverages Thillai Nagar{" "}
            </p>
          </div>
          <div>
            <h1 className="rating">4.4 *</h1>
            <p className="meal-price-msg">₹400 for one</p>
            <p className="delivery-time-style">30 mins</p>
          </div>
        </div>
      </div>

      {/* card-7 */}
      <div className="card-container">
        {/* <img className="card-images" src="https://b.zmtcdn.com/data/pictures/8/19813448/68b757e3d05955596a241d2a4984d144_o2_featured_v2.jpg" alt="" /> */}
        <div style={{ position: "relative", display: "inline-block" }}>
          <img
            className="card-images"
            src="https://b.zmtcdn.com/data/pictures/2/22037212/4fc643423cbb153f17d4310ace2fba4d_o2_featured_v2.jpg"
            alt="Sample"
            style={{ display: "block", width: "100%" }}
          />
          <div
            style={{
              position: "absolute",
              top: "120px",
              left: "0px",
              backgroundColor: "rgba(1, 28, 100, 0.6)",
              color: "white",
              padding: "5px 8px",
              borderRadius: "4px",
              fontWeight: "bold",
            }}
          >
            ₹200 OFF
          </div>
        </div>

        <div className="card-details">
          <div>
            <h1 className="hotelname">The Good Bowl</h1>
            <p className="cuisine-name">Thillai Nagar </p>
          </div>

          <div>
            <h1 className="rating">4.4 *</h1>
            <p className="meal-price-msg">₹400 for one</p>
            <p className="delivery-time-style"></p>
          </div>
        </div>
      </div>

      {/* card-8 */}
      <div className="card-container">
        {/* <img className="card-images" src="https://b.zmtcdn.com/data/pictures/8/19813448/68b757e3d05955596a241d2a4984d144_o2_featured_v2.jpg" alt="" /> */}
        <div style={{ position: "relative", display: "inline-block" }}>
          <img
            className="card-images"
            src="https://b.zmtcdn.com/data/pictures/6/20189456/b0fac4f5f7ab9eea71df22afcb2aa8ec_o2_featured_v2.jpg"
            alt="Sample"
            style={{ display: "block", width: "100%" }}
          />
          <div
            style={{
              position: "absolute",
              top: "120px",
              left: "0px",
              backgroundColor: "rgba(1, 28, 100, 0.6)",
              color: "white",
              padding: "5px 8px",
              borderRadius: "4px",
              fontWeight: "bold",
            }}
          >
            ₹200 OFF
          </div>
        </div>

        <div className="card-details">
          <div>
            <h1 className="hotelname">The Good Bowl</h1>
            <p className="cuisine-name">Thillai Nagar </p>
          </div>

          <div>
            <h1 className="rating">4.4 *</h1>
            <p className="meal-price-msg">₹400 for one</p>
            <p className="delivery-time-style"></p>
          </div>
        </div>
      </div>

      {/* card-9 */}
      <div className="card-container">
        {/* <img className="card-images" src="https://b.zmtcdn.com/data/pictures/8/19813448/68b757e3d05955596a241d2a4984d144_o2_featured_v2.jpg" alt="" /> */}
        <div style={{ position: "relative", display: "inline-block" }}>
          <img
            className="card-images"
            src="https://b.zmtcdn.com/data/pictures/6/60616/e299aee4dcd728c7a707ca5545cf9aa7_o2_featured_v2.jpg"
            alt="Sample"
            style={{ display: "block", width: "100%" }}
          />
          <div
            style={{
              position: "absolute",
              top: "120px",
              left: "0px",
              backgroundColor: "rgba(1, 28, 100, 0.6)",
              color: "white",
              padding: "5px 8px",
              borderRadius: "4px",
              fontWeight: "bold",
            }}
          >
            ₹200 OFF
          </div>
        </div>

        <div className="card-details">
          <div>
            <h1 className="hotelname">The Good Bowl</h1>
            <p className="cuisine-name">Thillai Nagar </p>
          </div>

          <div>
            <h1 className="rating">4.4 *</h1>
            <p className="meal-price-msg">₹400 for one</p>
            <p className="delivery-time-style"></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default cards;
