import React from 'react'
import './Myself.css'
import profile from '../../assets/me.jpg'

const Myself = () => {
  return (
    <div id='home'className='myself'>
      <div className='myself-image'>
        <img src={profile} alt="profile" />
      </div>
      <h2 className="name">Hi, I’m Dinal Peraketiya</h2>
         <p className="about">
        Computing and Information System Undergraduate
      </p>
    </div>
  )
}

export default Myself