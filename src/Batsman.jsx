import { useState } from "react"

export default function Batsman (){

const [score, setScore]= useState(0);



const handleSingles = () =>{
    const updatedScore = score + 1;
    setScore(updatedScore);
}
const handleFour = () =>{
    const updatedScore = score + 4;
    setScore(updatedScore);
}
const handleSix = () =>{
    const updatedScore = score + 6;
    setScore(updatedScore);
}


 const playerStyle ={
    border: '10px solid blueviolet',
    borderRadius: '20px',
    padding: '10px',
 }

    return(
      
        <div style={playerStyle}>

{
   score > 50 && alert('Congratulations! You score 50 runs')
}

            <h3>Player: Tamim Iqbal</h3>
            <h4>Score: {score} </h4>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}