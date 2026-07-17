import React from 'react'

const Beautyproduct = (props) => {
    const {title,image1, image2, image3, image4, image5, image6,price1, price2, price3, price4, price5, price6} = props.beautyproducts
  return (
    <div className='beautypro'>
        <h2>{title}</h2>
        <div className="beautyimage">
            <img src={image1} alt="image" />
            <img src={image2} alt="image" />
            <img src={image3} alt="image" />
            <img src={image4} alt="image" />
            <img src={image5} alt="image" />
            <img src={image1} alt="image" />
        </div>
    </div>
  )
}

export default Beautyproduct
