import { useState, useEffect } from "react";

import { createContext } from "react";
export let UserContext = createContext();


function UserProvider({ children }) {
  const [name, setName] = useState([]);

  useEffect(() => {
    async function getUser() {
      let res = await fetch("https://jsonplaceholder.typicode.com/users");
      if(!res.ok){
        throw new Error("Failed to fetch user data");
      }
      let data = await res.json();
      setName(data);
      console.log(data);
      
    }
    getUser();
  }, []);
  return (
    <UserContext.Provider value={{ name, setName }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
