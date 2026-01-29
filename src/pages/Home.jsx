import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../context/UserProvider'



function Home() {
    let {name, setName} = useContext(UserContext)
    console.log(name);
    

  return (
    <div>
      {name.map((item) => {
        return(
          <div key={item.id}>
            <h2>{item.name}</h2>
          </div>
        )
      })}
    </div>
  )
}

export default Home
