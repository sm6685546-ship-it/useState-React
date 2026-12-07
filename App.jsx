import React,{useState} from 'react'

const App = () => {
  const [num,setNum]=useState(10)
  const [inc,setinc]=useState("increasing")
  const [dec,setdec]=useState("decreasing")
  function changeNum(){
    setNum(20)
  }
    function increase(){
      setNum(num+1)
    }
    function decrease(){
      setNum(num-1)
    }

  
  return (
    <div>
      <h1>value of num is {num}</h1>
      <button onClick={changeNum}>click me</button>
      <button onClick={increase}>increasing</button>
      <button onClick={decrease}>decreasing</button>
      </div>
     
  
  )
}


export default App