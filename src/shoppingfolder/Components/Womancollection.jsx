import React from 'react'

const Womancollection = (props) => {
        const {title,image1, image2, image3, image4, image5, image6} = props.ladiesFashion

  return (
    <div className='womancollection'>
        <h2>{title}</h2>

        <div className="laidesimages">
            <img src={image1} alt="laidesfashion" />
            <img src={image2} alt="laidesfashion" />
            <img src={image3} alt="laidesfashion" />
            <img src={image4} alt="laidesfashion" />
            <img src={image5} alt="laidesfashion" />
            <img src={image6} alt="laidesfashion" />
        </div>
    </div>
  )
}

export default Womancollection
