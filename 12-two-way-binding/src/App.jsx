import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState("")

  const Submithandler=(e)=>{
      e.preventDefault()
      console.log("Format Submitted by",title);
      settitle("")
      
  }
  return (
    <div>
      <form onSubmit={(e)=>{
           Submithandler(e)
      }}>
        <input type="text" placeholder='Enter you name'
        value={title} 
        onChange={(e)=>{
           settitle(e.target.value)
        }}/>
        <button> Submit</button>
      </form>
    </div>
  )
}

export default App