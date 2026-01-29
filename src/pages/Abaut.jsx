import React from 'react'
import { useContext } from "react";
import { UserContext } from "../context/UserProvider";

function Abaut() {
  let { name, setName } = useContext(UserContext);
  console.log(name);
  
  return (
    <div>
    </div>
  )
}

export default Abaut
