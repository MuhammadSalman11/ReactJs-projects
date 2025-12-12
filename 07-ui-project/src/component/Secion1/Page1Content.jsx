import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='pb-15 pt-5 px-18 h-[90vh] flex items-center gap-20'>
        <LeftContent/>
        <RightContent users={props.users} tag={props.tag}/>
    </div>
  )
}

export default Page1Content
