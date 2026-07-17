import React,{useState} from 'react'

import Collection from '../Components/Collection'
import Baner from '../Components/Baner'
import Header from '../Components/Header'

import { Gents, Ladies,Beauty} from '../data'
import Womancollection from '../Components/Womancollection'
import Beautyproduct from '../Components/Beautyproduct'
import Footer from '../Components/Footer'




const Mainpage = () => {

    const [gentsFashion, setGentsFashion ]= useState(Gents)
    const [ladiesFashion, setLadiesFashion]= useState(Ladies)
    const [beautyproducts, setBeautyproduct]=useState(Beauty)

    console.log(Gents)
  return (
    <div>
      <Header/>
       <Baner/>
      <Collection gentsFashion={gentsFashion}/>
      <Womancollection ladiesFashion={ladiesFashion}/>
      <Beautyproduct beautyproducts={beautyproducts}/>
      <Footer/>
     
    </div>
  )
}

export default Mainpage
