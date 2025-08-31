import React from 'react'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Loginpage from './components/Loginpage'
import SignUp from './components/SignUp'
import Addbook from './components/Addbook'







export default function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    
    <Routes>
      <Route path='/' element={<Home/> }/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/login' element={<Loginpage/> }/>
      <Route path='/signup' element={<SignUp/> }/>
      <Route path='/addbook' element={<Addbook/> }/>

    </Routes>
    </BrowserRouter>
  )
}
