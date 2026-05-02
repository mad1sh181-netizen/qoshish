import React, {useState, useCallback} from 'react'

const Counter = ()=> {
    const [sanoq, setSanoq] = useState(0)
    const oshirish = useCallback(()=>{
        setSanoq((prev)=> prev +1)
    },[])
    console.log('1-topshiriq: Sanaoq kamponenti render boladi!');
    return(
        <div style={{border: '10px grey', padding: '12px'}}>
<h3>sanoq{sanoq}</h3>
<button onClick={oshirish}>oshirish</button>
        </div>
    )
}
export default Counter;




import React ,{useState, useCallback} from 'reat'

const Counter =() =>{
const [sanoq, setSanoq] = useState(0)
const oshirish =- useCallback(()=>{
    setSanoq((prev)=>prev+1)
},[])
console.log('hfuioeqrgqeuy');
return(
    <div style={{border:'dbjk', padding:'bajsh'}}>
<h3>setsanoq{setsanoq}</h3>
<button onClick ={oshirish}>oshirish</button>
    </div>
)
}



import React, 