import React from 'react'
import Section1 from './component/Secion1/Section1'
import Section2 from './component/Section2/Section2'

const App = () => {

  const users=[
    {
      img: " https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
      intro: " ",
      tag:"Statisfied "

    },
     
    {
      img: " https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      intro: " ",
      tag:"Underserved"

    },
    {
      img: " https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      intro: " ",
      tag:"Underbanked "

    },
    {
      img:" https://images.unsplash.com/photo-1507497806295-753c4108560c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjM4fHx3b3JraW5nfGVufDB8fDB8fHww",
      intro: " ",
      tag:"undermaster "

    },
    {
      img: " https://images.unsplash.com/photo-1540554430382-ebfea7bf5965?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjMyfHx3b3JraW5nfGVufDB8fDB8fHww",
      intro: " ",
      tag:"Undercover "

    }
  ]
  return (
    <div >
       <Section1 users={users}/>

       <Section2/>
    </div>
  )
}

export default App
