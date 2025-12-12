import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userdata, setUserdata] = useState([])
  const [index, setIndex] = useState(1)

  const getdata= async ()=>{
   const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
   
   setUserdata(response.data)
  }

  useEffect(function(){
    getdata()
  },[index])


let printUserdata=<h3 className='text-xs text-gray-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>loading...</h3>
if(userdata.length>0){
  printUserdata=userdata.map(function(elm,idx){
    return <div key={idx}>
         <a href={elm.url} target='_blank'>
          <div className='h-40 w-44 overflow-hidden rounded-xl'>
          <img className='h-full w-full object-cover' src={elm.download_url} alt="" />
         </div>
         <h2 className='font-bold text-lg'>{elm.author}</h2>
         </a>
    </div>
  })
}

  return (
    <div className='bg-black text-white min-h-screen p-4'>
   

      <div className='flex h-[82%] flex-wrap gap-4 p-2'>
     {printUserdata}
      </div>

      <div className='relative w-50 mx-auto mt-6 flex items-center justify-between'>
        <button 
        style={{opacity:index==1 ? 0.5 : 1}}
        className='bg-amber-400 text-black text-sm font-semibold cursor-pointer active:scale-95  px-4 py-2   rounded'
        onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setUserdata([])
          }
        }}
        >Prev</button>
        <h4 className='absolute left-1/2 -translate-x-1/2 font-semibold'>Page {index}</h4>
        <button className='bg-amber-400 text-black text-sm font-semibold cursor-pointer active:scale-95  px-4 py-2  rounded'
        onClick={()=>{
          setUserdata([])
          setIndex(index+1)
        }}
        >Next</button>
      </div>
    </div>
  )
}

export default App
