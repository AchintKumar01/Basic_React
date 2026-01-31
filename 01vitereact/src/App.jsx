import PrintName from "./sample"


function App() {

  return ( // Can return only one element so wrap all the elements under one element
    // <> </> wrapping in this is called fragment
    <>
      <PrintName />
      <h1>Hello World! Achint Kumar</h1>
      <p>Sample Code</p>
    </>
  )
}

export default App
