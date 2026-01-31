import React from 'react'

const UserContext = React.createContext()

export default UserContext

// context act as a global variable so that all the components can have the access of its values
// it avoids prop drilling search chatgpt