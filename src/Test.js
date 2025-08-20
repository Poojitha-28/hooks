// Which will render a digit and a number on clicking it should increase the count
import React from "react"
import { useState } from "react"
import { Reset } from "./Reset";

 export function Test ()
{
    const[number,setNumber] = useState(0);
    const function1 =()=>{
           setNumber(0);
    }
    return(
        <>{number}
        <button onClick={()=>{
            setNumber((prev) => prev+1)
        }}>Button</button>
        <Reset Onreset={function1}/>
        </>
    )
}
