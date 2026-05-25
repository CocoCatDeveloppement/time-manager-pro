import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Editor from './Editor'
import Footer from './Footer'
import './App.css'

function App() {
  return (
    <div className='App'>
      <h1>Time manager pro</h1>

      <Editor/>


      <Footer />

    </div>
  )


}

export default App
