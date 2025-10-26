

import Batsman from './Batsman'
import Counter from './Counter'
import './App.css'

function App() {



  function handleClick() {
    alert('I am clicked.')
  }

  function handleClickReason() {
    alert('Why did you click me? Golamer Putt!')
  }

  const handleClick3 = () => {
    alert('clicked-3')
  }

  const handleAdd6 = (num) => {
    const newNum = num + 6;
    alert(newNum);
  }

  

  return (
    <>

      <h1>React Core Concept-Part2</h1>

     

      <Counter></Counter>
      <br />
      <Batsman></Batsman>





      <br />
      <br />
      <br />

      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClickReason}>Don't Click</button>
      <button onClick={handleClick3}>Click Me-3</button>

      <button onClick={() => handleAdd6(19)}>Click Me for Add</button>


    </>
  )
}

export default App
