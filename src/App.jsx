import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './header'
import Description from './description'
export function button({onclick}){
  return(
    <button onClick={onClick}>Click</button>

  )
}
function App() {
  function sayhello(){
    alert("Hello !")
  }

  return (
    <>
    <Header />
    <Description name="this is my description"/>
    <button onClick={sayhello}/>
       <h1>this is my first page</h1>
       <div>my content</div>
    </>
  )
}

export default App