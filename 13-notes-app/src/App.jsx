import React, { useState } from 'react'


const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")

  const [task, setTask] = useState([])

  const Submithandler=(e)=>{
     e.preventDefault();
     
     const copytask=[...task]
     copytask.push({title,details})
     setTask(copytask)

     setTitle("")
     setDetails("")
      
  }

  const DeleteNote=(idx)=>{
    const copytask=[...task]
    copytask.splice(idx,1)
    setTask(copytask)
    
  }
   
  return ( 
    <div className='h-screen lg:flex bg-black text-white'>
       <form  onSubmit={(e)=>{
             Submithandler(e)
       }} className='flex lg:w-1/2  gap-4 flex-col items-start p-10  ' >
        <h1 className='text-4xl font-bold'> Add Notes</h1>
         
          <input
          className='px-5 w-full py-2 border-2  font-medium outline-none  rounded' 
         type="text"
          placeholder='Enter Notes '
          value={title} 
          onChange={(e)=>{
             setTitle(e.target.value)
          }}
          />
         <textarea
         className='px-5  w-full h-32 py-2 font-medium border-2  outline-none rounded' 
         type="text"
         placeholder='Write Details' 
         value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
          />
          <button className='bg-white w-full active:scale-90 font-medium text-black px-5 py-2 rounded '>Add Note</button>
       </form>
       <div className=' lg:w-1/2 lg:border-l-2 p-10'>
       <h1 className='text-4xl font-bold'> Recent Notes</h1>
        <div className=' flex flex-wrap gap-5 mt-5 items-start justify-start h-[90%] overflow-auto'>
            {task.map(function(elm,idx){
             
             return <div key={idx} className="flex justify-between flex-col  h-52 w-40 bg-cover text-black pt-9 pb-4 px-4 rounded-2xl   bg-[url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')]">
               
               <div>
                <h3 className='leading-tight text-lg font-bold'> {elm.title}</h3>
                <p className='leading-tight mt-2 text-sm font-semibold text-gray-600'>{elm.details}</p>
               </div>
               <button onClick={()=>{
                 DeleteNote(idx)
               }} className='bg-red-500 w-full cursor-pointer active:scale-95 text-xs py-1 font-bold text-white rounded '>Delete</button>
                
             </div>
              
            })}
        </div>
       </div>
    </div>
  )
}

export default App
