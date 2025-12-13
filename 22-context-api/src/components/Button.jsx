import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Button = () => {

   const [theme,setTheme]= useContext(ThemeDataContext)

   function changetheme(){
        setTheme("Dark")
   }
  return (
    <div>
      <button onClick={changetheme}>Change Theme {theme}</button>
    </div>
  )
}

export default Button
