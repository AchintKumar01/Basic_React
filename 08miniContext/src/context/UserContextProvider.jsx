import React, { useState } from 'react'
import UserContext from './UserContext'

// UserContextProvider will provide the access of the values or methods which are passed through it
const UserContextProvider = ({children}) => {
    const [user, setUser] = useState(null)
  return (
    <UserContext.Provider value={{user, setUser}}>
      {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider
// children is giving access of both user and setUser