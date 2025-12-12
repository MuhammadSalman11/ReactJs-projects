import React from 'react'

const App = () => {

  // function btnclick() {
  //   console.log("button click");
    
  // }

  const pagescrolling=(elm)=>{
    if(elm>0){
      console.log("seeda scrolling ");
      
    }
    else{
      console.log("ulta scrollling");
      
    }
    
  }
  return (
    <div onWheel={(elm)=>{
          pagescrolling(elm.deltaY)
    }}>
        {/* <input onChange={function(elm){
          console.log(elm.target.value);
          
        }} type="text" placeholder='enter name ' /> */}

        <div className="page1"></div>
        <div className="page2"></div>
        <div className="page3"></div>
    </div>
  )
}

export default App


// use state -> determine/change the  state of variable  from one state to another , we cannot the directly change the varaible we use react 
// use effect->  whne we want to run side function with the main function like mount or unmount Api call, DOM manipulation,event listener  
   
// use Ref->   use to select the dom elements 
// use Context -> use to manage the global context ,help in data transfer ,like light and dark theme on website which can be asseccible from anywhere 
// use reducer -> use to manage the complex things , like without login which things are asseccible to user which are not ,or complex global state manager  

// use memo or use callback-> help in  optimization or Avoid  randerization of website 






