import React from 'react'
import './Sidebar.css'
import {assets} from '../../assets/assets'

const Sidebar = () => {
  return (
    <div className='side-nav'>
      <div className="side-bar">
        <div className="top">
          <img className="menu-icon" src={assets.menuIcon} alt="" />
          <img className="chats-icon" src={assets.chatsIcon} alt="" />
        </div>
        <div className="bottum">
          <img className="settings-icon" src={assets.settingsIcon} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Sidebar
