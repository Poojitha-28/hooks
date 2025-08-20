import React, {useState,useEffect,useContext} from "react"
 import { LoginContext } from "./Context"
const Effect=()=>{
 const value=useContext(LoginContext);
 return(
    <>
    {value}
    </>
 )
}

