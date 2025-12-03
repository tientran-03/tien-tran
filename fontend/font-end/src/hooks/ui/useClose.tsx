import React, { useEffect } from "react";
export function useClickOutside(
    ref:React.RefObject<HTMLObjectElement>,
    handle :() => void
){
    useEffect(()=>{
        function handleClick(event:MouseEvent){
            if(ref.current && !ref.current.contains(event?.target as Node)){
                handle();
            }
        }
        document.addEventListener("mousedown",handleClick);
        return() =>{
            document.removeEventListener("mousedown",handleClick);
        }
    },[ref,handle]);
}