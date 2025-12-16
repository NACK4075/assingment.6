import { useState } from "react"
function AgeComponent(){
    const name ="Hello"
    const [age,setAge]= useState(20)

  function add(){
  setAge(age+1)
  }
  function Subtract(){
  setAge(age-1)
  }

    
    return (
        <div>
            <h1>{name}</h1>
            <p>dddddddddddddddddd</p>
            <h2>อายุ = {age}</h2>
          <button onClick={add}>เพื่ม</button>
          <button onClick={Subtract}>ลด</button>
        </div>
    )
}

export default AgeComponent