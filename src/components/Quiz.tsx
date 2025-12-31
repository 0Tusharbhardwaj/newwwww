import {useState} from "react";
export default function Quiz(){
 const[d,setD]=useState(false);
 return(<div>{!d?<button onClick={()=>setD(true)}>Answer</button>:<p>You know us perfectly ❤️</p>}</div>);
}
