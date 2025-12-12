import React from 'react'

const App = () => {

  const Submithandler=(e)=>{
      e.preventDefault()
      console.log("Format Submitted");
      
  }
  return (
    <div>
      <form onSubmit={(e)=>{
           Submithandler(e)
      }}>
        <input type="text" placeholder='Enter you name' />
        <button> Submit</button>
      </form>
    </div>
  )
}

export default App
