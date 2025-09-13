import { useState,useEffect } from "react";
const usedebounce =(value,delay)=>{
    const [debouncevalue,setdebouncevalue] = useState(value);
    useEffect(()=>{
        const handler=setTimeout(()=>{
            setdebouncevalue(value);
        },delay);
        return ()=>{
            clearTimeout(handler);
        };

    },[value,delay]);
    return debouncevalue;
};
export default usedebounce;