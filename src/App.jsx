

import { useState } from 'react'
import './App.css'
import Funcount from './Funcount'
const[count,setCount]=useState(0)
function App(){
  
  return (
   <>
  <Funcount></Funcount>
   </>
  )
}

export default App
