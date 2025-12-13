import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Button from './components/Button'

const App = () => {

  // const [theme, setTheme] = useState("Light")
  return (
    <div>
         <Navbar />
         {/* <h3> This is the NAvbar</h3>
         <h3>I am salman sukhera</h3> */}
         <Button />
    </div>
  )
}

export default App
