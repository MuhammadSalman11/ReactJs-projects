import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  // const getdata = async () =>{
  //     const response= await fetch('https://jsonplaceholder.typicode.com/todos/1')

  //     const data= await response.json()
  //     console.log(data);
      
      
  // }

  const [data, setData] = useState([])

  const getdata= async () =>{
    //  const response= await axios.get('https://jsonplaceholder.typicode.com/todos/1')
    //  console.log(response.data);

     const response= await axios.get('https://picsum.photos/v2/list')
    //  console.log(response);
    // console.log(response.data);

    setData(response.data)

    
     
  }
  return (
    <div>
      <button onClick={getdata}>Get Data</button>
      <div>
        {data.map(function(elm,idx){
            return <h3>{elm.author} {idx}</h3>
        })}
      </div>
    </div>
  )
}

export default App
