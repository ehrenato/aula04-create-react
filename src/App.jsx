import { useState } from 'react'
import './App.css'
import Mensagem from './Mensagem'

function App() {
  const [count, setCount] = useState(0)

  return (
    
      <>
      <h3>Olá, meu nome é Renato e sou professor no curso de ADS!</h3>
      <Mensagem />
      </>
    
  )
}

export default App
