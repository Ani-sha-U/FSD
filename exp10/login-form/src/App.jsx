import { useState } from 'react'
import Login from "./components/login"
import Signup from "./components/Signup"
import './App.css'

function App() {
  const[login, setLogin]=useState(true);
  return(
    <div className='app-card'>
      {login? <Login onSwitch={()=>setLogin(false)}/>:<Signup onSwitch={()=>setLogin(true)}/>}
    </div>
  );
}

export default App
