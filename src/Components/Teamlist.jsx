import React, { useState } from 'react'
import Membercard from './Membercard'
import {teamMembers} from '../team.js'

function Teamlist() {

  const [teamData, setTeamData] = useState(teamMembers);
  return (
    <div className='teamList'>
      {teamData.map((team, index) =>  {
        return  (<Membercard  team = {team} key = {index}/>)
      }
        
      )}
    </div>
  )
}

export default Teamlist;
