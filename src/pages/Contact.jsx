import React from 'react'
import { useContext } from "react";
import { UserContext } from "../context/UserProvider";
;
function Contact() {
  let { name, setName } = useContext(UserContext);
  return (
    <div>
    </div>
  )
}

export default Contact
