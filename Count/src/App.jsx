import React, { useState } from "react"

export default function App() {
  //const count = 0
  let[count, setCount] = useState(0);
  let[fname, setName] = useState("");

  let inc = () => {
    setCount(count + 1);
  };
  let showMessage = () => {
    setName("love you thanushaa.....!");
  };

  return(
    <div>
    <h1>The Count is {count}</h1>
     <h1>{fname}</h1>
    <button onClick={inc}>increment count</button>
    <button onClick={() => {setCount(count - 1)}}>decrement count</button>
    <button onClick={() => {setCount(0)}}>reset</button>
    <button onClick={showMessage}>click here</button>
    <br />
    <br />
   
    </div>
  )
}  