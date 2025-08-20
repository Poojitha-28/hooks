import React , {useReducer} from "react";

const reducer= (state,action)=>{
    switch(action.type)
    {
        case "increase":
             return {...state,count:state.count+1};
        case "decrease":
              return {...state,count:state.count-1};
        case "name":
            return {...state,name:action.result}
    }

};
const intialState={count:0,name:''}
const Reduce=()=>{
    const[state,dispatch]=useReducer(reducer,intialState)
    return(
        <>
        <h1>{state.name} has clicked the counter {state.count}</h1>
        <input type="text" onChange={(e)=>dispatch({type:'name',result:e.target.value})} />
        <button onClick={()=>dispatch({type:'increase'})} >Increase</button>
        <button onClick={()=>dispatch({type:'decrease'})} >Decrease</button>
</>
    )
}
export default Reduce;