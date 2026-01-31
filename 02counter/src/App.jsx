import { useState } from 'react' // this useState is a hook use to change the state of a variable in the UI
// change the value of variable wherever the variable is present in the UI
function App() {

  let [counter,setCounter] = useState(15) // useState return a array having 2 elements 1st as value and 2nd as a function to be implement on the value
  // counter setCounter name given as per user choice
  // let counter = 15

  const addValue = ()=>{
    if(counter<20){
      // counter = counter + 1
      // setCounter(counter)

      // setCounter(counter+1) // In this case counter will be only increased by 1
      // // as it receives same counter value again and again
      // setCounter(counter+1)
      // setCounter(counter+1)
      // setCounter(counter+1)
      // setCounter(counter+1)

      // setCounter takes call back so prevCounter first takes last updated state then increment the value
      setCounter(prevCounter => prevCounter+1)
      setCounter(prevCounter => prevCounter+1)
      setCounter(prevCounter => prevCounter+1)
      setCounter(prevCounter => prevCounter+1)
    }
  }

  const removeValue = ()=>{
    if(counter>0){
      setCounter(counter-1)
    }
  }

  return (
    <>
      <h1>Hello World</h1>
      <h2>Counter Value: {counter}</h2>

      <button 
      onClick={addValue}
      >Add Value{counter}</button>
      <br/>
      <button
      onClick={removeValue}
      >Remove Value{counter}</button>
    </>
  )
}

export default App
