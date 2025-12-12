import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full gap-5 flex rounded-2xl  overflow-x-auto flex-nowrap p-5 w-3/4'>
        {props.users.map(function(elm,idx){
          
          return <RightCard key={idx} id={idx} img={elm.img} tag={elm.tag}/>
        })}
    </div>
  )
}

export default RightContent
