import React from 'react'

function Membercard({team}) {
    const {name,role,profilePic} = team;
  return (
    <div className='teamCard'>
        <div className='teamCardImage'>
        <img src={profilePic} alt="profile_piture"  />
        </div>
        <h3 className='title'>{name}</h3>
        <h4 className='role'>{role}</h4>
      
    </div>
  )
}

export default Membercard;
