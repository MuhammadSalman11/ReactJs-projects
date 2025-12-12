import React from 'react'
import { useNavigate } from 'react-router-dom';

const Navbar2 = () => {
     const navigate= useNavigate()

  return (
    <div className='px-4 py-2 bg-cyan-800'>
        <button onClick={()=>{
        navigate('/')
      }} className='bg-emerald-800 font-medium px-5 py-2 rounded m-2 active:scale-95 cursor-pointer'>Return to Home Page</button>

      <button onClick={()=>{
         navigate(-1)
      }} className='bg-emerald-800 font-medium px-5 py-2 rounded m-2 active:scale-95 cursor-pointer'>Back</button>

      <button onClick={()=>{
         navigate(+1)
      }} className='bg-emerald-800 font-medium px-5 py-2 rounded m-2 active:scale-95 cursor-pointer'>Next</button>
    </div>
  )
}

export default Navbar2