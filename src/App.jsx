import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FullInfo from './FullInfo.jsx'
import Educationalback from './Educationalback.jsx'

function App() {
  
  return ( 
      <div className='container'>
        <h1 className='title'>Student Profile</h1>

        <FullInfo firstName="Florante"
         lastName="Dantayana" 
         middleName="Caparos"
          address="Brgy.2 Mamburao" 
          birthdate="04/30/2004"/>

        <Educationalback 
        elementary="Tayamaan Elementary School" 
        elementaryYear="2016"
         juniorHigh="Mamburao National High School" 
         juniorHighYear="2020"
          seniorHigh="Mamburao National High School" 
          seniorHighYear="2022"
           college="OMSC Mamburao Campus" 
           collegeYear="Present"/>
      </div>
  )
}

export default App;
