import React from 'react';
import { useLocation } from 'react-router-dom';

import logoFull from './assets/images/logo-full.svg'

import Background from './assets/images/background-desktop.png'
import TicketPattern from './assets/images/pattern-ticket.svg'

export default function Ticket() {

  const location = useLocation()
  const {name, email, github, avatarPreview} = location.state || {}
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-GB");


  const styles = {
    padding: '50px',
    backgroundImage: `url(${Background})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "100%",
    width: "100%"
  }
  
  return (
    <div style={styles}>
      <div>
        <h1>
          Congrats <span>{name}</span>! <br /> 
          Your Ticket is ready.
        </h1>

        <p>
          We have emailed your ticket to <span>{email}</span> <br />
          and will send information to you later!
        </p>
      </div>

      <div className='ticket-container relative'>
        <img src={TicketPattern} alt="ticket background" className="ticket-bg" />

        <div className="ticket-details">

          <div className="top">
            <img width='150px' src={logoFull} alt="" />
            <p>{formattedDate} / Justin, TX</p>
          </div>

          <div className="main-info">
            {avatarPreview && (
              <img src={avatarPreview} className="ticket-avatar" alt="avatar" />
            )}
            <div className='info'>
              <h2 className="ticket-name">{name}</h2>
              <p className="ticket-github">@{github}</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}
