import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'

import  Background  from './assets/images/background-desktop.png'
import  circleBackground  from './assets/images/pattern-circle.svg'
import  lineBackground  from './assets/images/pattern-lines.svg'
import  squibbyBackground  from './assets/images/pattern-squiggly-line-bottom-desktop.svg'

import HeroSection from './HeroSection'
import DetailsForm from './DetailsForm'
import Ticket from './Ticket'
import { Routes, Route } from 'react-router-dom'

function App() {

  const styles = {
    padding : '50px',
    backgroundImage: `
      url(${Background}), 
      url(${lineBackground})`,
    
    backgroundSize: "cover", 
    backgroundPosition: "center", 
    backgroundRepeat: "no-repeat", 
    height: "100%", 
    width: "100%"
    
  }

  return (
    <div style={styles}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <DetailsForm />
            </>
          }
        />
        <Route 
          path="/ticket" 
          element={
            <Ticket />} />
      </Routes>
    </div>
  )
}

export default App