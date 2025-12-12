import React from 'react'



// Local storage is a data that is  store data on browser a short data store permanently
// Session data is data which store until  you are active on browser



const App = () => {

  // localStorage.clear()

  localStorage.setItem('user','salman')
  localStorage.setItem('age','22')
  
  const name=localStorage.getItem('user')
  const saal=localStorage.getItem('age')
  console.log(name,saal);
  
  
  localStorage.removeItem('age')

  const intro={
    username:'salman',
    age:'22',
    city:'Pakpattan'
  }

  localStorage.setItem('info',JSON.stringify(intro))

  const information=JSON.parse(localStorage.getItem('info'))
  console.log(information);
  
  return (
    <div>
      App
    </div>
  )
}

export default App
