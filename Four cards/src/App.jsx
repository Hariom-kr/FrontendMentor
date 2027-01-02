import { useState } from 'react'
import './App.css'
import Card from "./Card"
import './index.css'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-white">
     <Card/>
    </div>
  )
}

export default App
