import React from 'react'
import TopBar from '../components/TopBar'
import ItemDisplay from '../components/ItemDisplay'
import Chains from '../components/Chains'
import FirmControllers from '../components/FirmControllers'
import ProductMenu from '../components/ProductMenu'

const LandingPage = () => {
  return (
    <div>
      <TopBar />
      <div className="landingSection">
      <ItemDisplay />
      <Chains />
      <FirmControllers/>
      </div>
    </div>
  )
}
export default LandingPage