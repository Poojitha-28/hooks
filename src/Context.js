import React, {useState,useEffect,createContext} from "react"
import Effect from './Effect'

export const LoginContext= createContext();
const Context=()=>{
<LoginContext.Provider value={true}>
   <Effect />
    </LoginContext.Provider>
}

export default Context;
