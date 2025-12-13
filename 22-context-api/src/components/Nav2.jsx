import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Nav2 = () => {

  // const data =useContext(ThemeDataContext)
  // console.log(data);
   const [theme,setTheme]=useContext(ThemeDataContext)
  console.log(theme);
  
  return (
    <div className='nav2'>
      <h3>Home</h3>
      <h3>About</h3>
      <h3>Contact</h3>
      <h3>Service</h3>
      <h3>{theme}</h3>
      
    </div>
  )
}

export default Nav2
