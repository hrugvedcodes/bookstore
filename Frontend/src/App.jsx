import React from 'react'
import Home from './components/Home/Home'
import { Route, Routes } from 'react-router-dom'
import Course from './components/Course'
import Signup from './components/Signup'
import Contactus from './components/Contactus'


const App = () => {
  return (
  <>
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/create' element={<Course/>}/>
    <Route path='/signup' element={<Signup/>}/>
     <Route path='/contact' element={<Contactus/>}/>
  </Routes>
  
     
  </>
    
    
  )
}

export default App
