import React from 'react'
import { useState } from 'react'



const App = () => {

  // const [num, setNum] = useState(15)
  // const [username, setusername] = useState("salman")
  

  // const Changenum=()=>{
  //   setNum(20)
  //   setusername("salman sukhera ")
  // }

  const [num, setnum] = useState(0)

  function IncreseNum(){
    setnum(num+1)
  }

  function DecreseNum(){
    setnum(num-1)
  }

  return (
    <div>
        {/* <h1>value of a is {num}  <br />
        value of user is {username}</h1>
        <button onClick={Changenum}>Click me </button> */}
        <h1>{num}</h1>
        <button onClick={IncreseNum}>Increse</button>
        <button onClick={DecreseNum}>Decrease</button>
    </div>
  )
}

export default App
