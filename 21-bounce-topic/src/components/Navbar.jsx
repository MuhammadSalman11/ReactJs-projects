import React, { useState } from 'react'

const Navbar = (props) => {

    function changetheme(){
        props.setTheme("Dark")
    }
   
  return (
    <div>
          <button onClick={changetheme}>Change theme</button>
    </div>
  )
}

export default Navbar