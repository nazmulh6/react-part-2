







import Hawkers from './Hawkers'
import Friends from './Friends'
import Users from './Users'
import Batsman from './Batsman'
import Counter from './Counter'
import './App.css'
import { Suspense } from 'react'



const fetchHawkers = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}


  const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())


const fetchFriends = async()=>{
const res = await fetch('https://jsonplaceholder.typicode.com/users');
return res.json()
}

function App() {

  const hawkersPromise = fetchHawkers();

const friendsPromise = fetchFriends();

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

      <Suspense fallback={ <h3>Hawkers are running....</h3> }>
        <Hawkers hawkersPromise={hawkersPromise}></Hawkers>
      </Suspense>

     <Suspense fallback={ <h3>Friends are comming for treat...</h3> }>
      <Friends friendsPromise={friendsPromise}></Friends>
     </Suspense>
     <Suspense fallback={ <h3>Loading...</h3> }>
      <Users fetchUsers={fetchUsers}></Users>
     </Suspense>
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
