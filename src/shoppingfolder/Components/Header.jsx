import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faOpencart } from '@fortawesome/free-brands-svg-icons'

const Header = () => {
  return (
    <div className='Headersection'>
        <div className="left">
          <div className="titel">
              <h1>Secound Skin</h1>
          </div>
        </div>


        <div className="center">
            <ul>
                <li>Mens</li>
                <li>Womans</li>
                <li>Children</li>
                <li>Bueaty</li>
            </ul>
        </div>
        <div className="search">
            <input type="text" placeholder='Search'/>
        </div>

        <div className="right">
               <div className="signin">
                Signin/Sigup
               </div>
               <div className="cart">
                <FontAwesomeIcon icon={faOpencart}/>
               </div>
        </div>
      
    </div>
  )
}

export default Header
