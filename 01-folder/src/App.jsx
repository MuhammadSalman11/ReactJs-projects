import React from 'react'
import card from './Components/Card'
import Navbar from './Components/Navbar'

 

const name = "salman sukhera "
const App = () => {
  return (
    <div>
      <Navbar/>
      {card()}
     

    </div>
  )
}

export default App

