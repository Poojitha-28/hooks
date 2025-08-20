import React,{useEffect, useRef,useState} from "react";

 const Ref= ()=>{
    const [count,setCount]=useState(0);
    const[name,setName] = useState(0);
    const ref= useRef();
    useEffect(()=>{
        ref.current=ref.current+1
    })
    return(
        <>
          <h1>Test</h1>
          <input type='text' onChange={(e)=>setName(e.target.value)}  ref={ref}/>
          <button onClick={()=>(ref.current.style.width="300px")}>Increase</button>
          <h2>Name :{name}</h2>
          <h2>renders :{}</h2>

        </>
    )
}
export default Ref;
