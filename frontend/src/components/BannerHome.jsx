import React from 'react'
import {bannerHomeStyles} from '../assets/dummyStyles'  
import Navbar from './Navbar';
const BannerHome = () => {
  return (
    <div className={bannerHomeStyles.container}>
        <div className={bannerHomeStyles.navbarWrapper}>
            <Navbar />  
        </div>
        {/* bg video here */}
        <div className={bannerHomeStyles.videoContainer}></div>
    </div>
  )
}

export default BannerHome
