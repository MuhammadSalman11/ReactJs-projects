import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between '> 
             <h2 className='bg-white  text-1xl font-semibold flex rounded-full items-center justify-center h-9 w-9'>{props.id+1}</h2>
          <div>
            <p className='text-medium leading-normal text-white mb-5'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero nihil veniam dolorem odit animi iste?</p>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white font-medium px-7 py-2 rounded-full'>
                    {props.tag}</button>
                <button className='bg-blue-600 text-white font-medium px-4 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
          </div>
          </div>
  )
}

export default RightCardContent
