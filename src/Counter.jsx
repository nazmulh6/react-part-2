import { useState } from "react"

export default function Counter(){

const [count, setCount] = useState(0);

const handleAdd = ()=>{
    // console.log('Yeah! I am clicked')
    const newCount = count + 1;
    setCount(newCount);
}


    const counterStyle ={
        border: '10px solid seagreen',
        borderRadius: '20px'
    }
    return(
        <div style={counterStyle}>
        <h2>Count: {count} </h2>
        <button onClick={handleAdd}>Add</button>
        </div>
    )
}