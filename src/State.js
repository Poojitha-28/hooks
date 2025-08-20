import React, {useReducer,useState} from "react";


const State = ()=>{
    const[details,setDetails] = useState({name:'',counter:0})
    return(
        <>
        <h1>{details.name} has clicked the counter {details.counter}</h1>
        <input type="text" onChange={(e)=>setDetails((prev)=>(
            {...prev,name:e.target.value}
        ))} />
        <button onClick={()=>setDetails((prev)=>(
            {...prev,counter:prev.counter+1}
            ))}>Increase</button>
        
        <button onClick={()=>setDetails((prev)=>(
            {...prev,counter:prev.counter-1}
            ))}>decrease</button>
        </>
    )
}
export default State;