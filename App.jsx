import React,{useState} from 'react';

const App = () => {
  const[num,setNum]=useState({username:'saima',age:20})
  const btnClicked=()=>{
    const newNum={...num};
    newNum.username='parveen'
    newNum.age=19
    setNum(newNum)
  }
  return (
    <div> 
      <h1>{num.username} and his age is{num.age}</h1>
      <button onClick={btnClicked}>click me</button>
    </div>
  )
}

export default App