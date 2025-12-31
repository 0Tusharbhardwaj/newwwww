import {useEffect} from "react";
export default function HeartCursor(){
 useEffect(()=>{
  const h=(e:MouseEvent)=>{
   const d=document.createElement("div");
   d.innerText="❤";
   d.style.position="fixed";
   d.style.left=e.clientX+"px";
   d.style.top=e.clientY+"px";
   d.style.pointerEvents="none";
   document.body.appendChild(d);
   setTimeout(()=>d.remove(),600);
  };
  window.addEventListener("mousemove",h);
  return()=>window.removeEventListener("mousemove",h);
 },[]);
 return null;
}
