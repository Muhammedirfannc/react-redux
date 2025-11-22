import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

function Counter() {
    const value=useSelector((state) =>{
        return state.value;
    });
    console.log(value); 
    
    const dispatch = useDispatch();
  return (
    <div>
      <h1>Count:{value}</h1>
      <button onClick={()=>dispatch({type:"increment"})}>Increment</button>
      <button onClick={()=>dispatch({type:"decrement"})}>Decrement</button>
    </div>
  )
}

export default Counter
