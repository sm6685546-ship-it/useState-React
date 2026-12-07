import React,{useState} from 'react';

const App = () => {

  const [count, setCount] = useState(10);
  function increment(){
    setCount(count+1)
  }
  function decrement(){
    setCount(count-1)
  }
  function reset(){
    setCount(0)
  }
  return (
    <div className="h1">COUNTER APP
      <h1>{count}</h1>
      <button onClick={increment}className="btn1">increment</button>
      <button onClick={decrement}className="btn2">decrement</button>
      <button onClick={reset} className="btn3">Reset</button>
    </div>
  )
}

export default App