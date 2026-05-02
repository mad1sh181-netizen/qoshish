import React,{ useState, useCallback } from "react";

const Counter = () => {
    const [sanoq, setSanoq] = useState(0);

    const oshirish =useCallback(()=>{
        setSanoq((prev) => prev +1)
    }, [])
    console.log("1-topshiriq: Sanaoq kamponenti render boladi!");
   
    return(
        <div style={{border: "1px solid gray", padding: "10px",margin:"10px"}}> 
<h3>Sanoq {sanoq}</h3>
<button onClick={oshirish}>qoshish</button>
        </div>
    )
}
export default Counter;