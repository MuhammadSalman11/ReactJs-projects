import React, { useState } from 'react'

const App = () => {

  // const [num, setnum] = useState({user:"salman",number:"10"})
  // const [num, setnum] = useState([10,20,30])
  const [num, setnum] = useState(10)

  // const Numprint=()=>{
  //     const Newnum={...num}
  //     // destructutre 
  //      Newnum.user="salman sukhera"
  //      setnum(Newnum)

    //  or 

    //  setnum(prevous=>({...prevous,number:20}))
     
  // }

  // const Numprint=()=>{
  //     const Newnum=[...num]
  //     // destructutre 
  //      Newnum.push(90)
  //      setnum(Newnum)

  // }


// bach update
  const Numprint=()=>{
    setnum(prev=>(prev+1))
     setnum(prev=>(prev+1))
      setnum(prev=>(prev+1))
    
  }

  return (
    <div>
      {/* <h1>{num.user} {num.number}</h1> */}
      <h1>{num}</h1>
      <button onClick={Numprint}>Click it </button>
    </div>
  )
}

export default App
