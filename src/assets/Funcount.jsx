import React, { useState } from 'react'

function Funcount() {
    const[count,setCount]=useState

    const increment=()=>{
        setCount(count+1);
    };
     const reset=()=>{
        setCount(0)
     };
     const decrement=()=>{
        if(count>0)
            setCount(count-1);
        
     };
  return (
    <div>
      <h1>
        Funcount:{count}
      </h1>
      <button onClick={Increment}>Increment</button>
       <button onClick={reset}>reset</button>
        <button onClick={decrement}>decrement</button>
    </div>
  )
}

export default Funcount
