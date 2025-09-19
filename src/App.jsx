
import './App.css'

import Counter from './Counter.jsx'
import Batsman  from './Batsman.jsx'
function App() {

  function hanndelClick(){
    alert("Button Clicked")
  }

  const hanndelClick2=()=>{
    alert("Button Clicked 2")
  }

 const handleClick4=(num) =>
 {
  const newNum = num + 5;
  alert(newNum);
 }
  return (
    <>
 
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>

      {/* <button onClick="hanndelClick()">Click Me</button> */}
      <button onClick={hanndelClick}>Click Me</button>
      <button onClick={hanndelClick2}>Click Me 2</button>
      <button onClick={() => alert('clike 3')}>Click Me 3</button>

      <button onClick={()=>handleClick4(10)}>Click add 4</button>
    </>
  )
}

export default App
