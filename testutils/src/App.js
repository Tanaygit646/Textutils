import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Textarea from './components/Textarea';
import Alert from './components/Alert';

function App() {
  const [alert,setAlert] = useState(null)
  const [mode , setMode] = useState("light")
  const toggle = () =>{
    if(mode === "light"){
      setMode("dark");
      document.body.style.backgroundColor = "grey"
    }else{
      setMode("light");
      document.body.style.backgroundColor = "light"
    }
  }
  const showAlert = (type,message)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(() => setAlert(null), 2000);

  }

  return (
    <div>
      <Navbar mode={mode} toggle={toggle}/>
      <Alert alert={alert} />
      <div className='container mt-5'>
        <Textarea showAlert={showAlert} alert={alert}/>
      </div>
    </div>
  );
}

export default App;
