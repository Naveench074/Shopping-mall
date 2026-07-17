import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook,faInstagram,faTelegram } from '@fortawesome/free-brands-svg-icons'

const Footer = () => {
  return (
    <div className='footersection'>
        <div className="customerservice">
            <h2>Customer service</h2>

            <div className="services">
              <h4>Return & refund</h4>
              <h4>Terms and conditions</h4>
              <h4>Privacy Pollicy</h4>
            </div>
        </div>


        <div className="storelocation">
          <div className="store">
            <h2>Secound Skin Store</h2>

            <div className="location">
              <h4>Store Location</h4>
              <h4>Store Hours</h4>
              <h4>Store Events</h4>
              <h4>Ss Store Suupport</h4>
            </div>
          </div>
        </div>

        <div className="about">
          <div className="aboutus">
            <h2>About Us</h2>

            <div className="us">
              <h4>Our Story</h4>
              <h4>Carrer with SS</h4>
              <h4>News</h4>
            </div>
          </div>

        </div>

        <div className="followsus">
          <div className="follow">
            <h2>Follow Us</h2>

            <div className="fus">
              <FontAwesomeIcon icon={faFacebook} />
              <FontAwesomeIcon icon={faInstagram}/>
              <FontAwesomeIcon icon={faTelegram}/>
             
            </div>
          </div>
            
        </div>
      
    </div>
  )
}

export default Footer
