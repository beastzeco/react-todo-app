
import React,{useState} from 'react'

const App = () => {
    const [item,setItem] =useState("")
    const[items,setItems]=useState([])
        const add=(e)=>{
         
          setItems([...items,item])
          setItem("")
        }
   
  return (
   <div>

        <input onChange={(e)=>setItem(e.target.value)} value={item}></input>
        <button onClick={add}> +</button>
        {items.map((item,index)=>{
            return(<h1 key={index}>{item}</h1>)
        })}
    </div>
  )
}

export default App