import React from 'react'
import Card from './Components/Card'


const App = () => {
  return (
    <div className='parent'>
      <Card user="Salman" age={18} img="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSlMfwOaVSZg3RfjPzv0MizIV5H4p6-hj2GRw2lPyR6sY4BwPl-ovHCBcekg-sfbEPYwAnPKqwn" />
      <Card user="Asim" age={20} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP8yGuDDBINqOdIbbrUVrBZvNwCTQMp_0ZCg&s"/>
    </div>
  )
}

export default App
