import React,{useState} from 'react';
const App = () => {
  const [isLoggedIn,setLoggedIn]=useState(true)
   function login(){
    setLoggedIn(true)
   }
   function logout(){
    setLoggedIn(false)
   }
  return (
    <div>
      <h1>{isLoggedIn ? " u r welcome":"please login"}</h1>
      <button className="btn1" onClick={login}>login</button>
      <button className="btn2" onClick={logout}>logout</button>
    </div>
  )
}

export default App