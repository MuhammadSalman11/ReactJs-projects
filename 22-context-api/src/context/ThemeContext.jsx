import React, { createContext, useState } from 'react'

// export const PostData= createContext()
 export const ThemeDataContext = createContext()

const ThemeContext = (props) => {

const [theme, setTheme] = useState("Light")

  return (
    <div>
        {/* <PostData.Provider value='Sukhera'> 
            {props.children}
        </PostData.Provider> */}

        <ThemeDataContext.Provider value={[theme,setTheme]}>
            {props.children}
        </ThemeDataContext.Provider>
    </div>
  )
}

export default ThemeContext