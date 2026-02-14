import React from 'react'
import './AppDowlord.css'
import { assets } from '../../assets/assets'

const AppDowlord = () => {
  return (
    <div className="app-download" id='app-dowload'>

    <p>For Better Experience Dowload<br/> Tomato App</p>
    <div className="app-dowload-platforms">
        <img src={assets.play_store} alt=''/>
        <img src={assets.app_store}alt=''/>
    </div>

    </div>
  )
}

export default AppDowlord