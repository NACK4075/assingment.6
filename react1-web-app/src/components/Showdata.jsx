import { useState } from "react"
function Showdata(){

   const [data,setData] = useState ([
   {id:1,name:"นาย A",gender:"ชาย"} ,
   {id:2,name:"นาย B",gender:"ชาย"}
   ])

  console.table(data)

 const [show, setShow]= useState(true)

    return (
    <div>
    <h1>จำนวนประชากร {data.length}</h1>
    <button onClick={()=>setShow(!show)}>{show?  "ซ่อน":"แสดง"}</button>
     <ul>
            {show && data.map((item) => (
            <li key={item.id}>{item.name} | {item.name} | {item.gender}</li>
            ))}
            </ul>
    </div>
    )
    
}

export default Showdata

