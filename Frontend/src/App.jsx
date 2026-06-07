import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import {ThreeDots} from 'react-loader-spinner'
import Home from './Home'
import Skill from '../src/Project Pages/Skill'
import Project from './Project'
import MenuBar from './Navbars/MenuBar'
import Contact from './Contact'


// ✅ Separate component to use useLocation inside BrowserRouter
function AppContent() {
  const location = useLocation()
  const [loader, setLoader] = useState(true)

  useEffect(() => {
  setLoader(true) 
    const timer = setTimeout(() => {
      setLoader(false)
    }, 1000)                                 // 2s is better for route changes
    return () => clearTimeout(timer)
  }, [location.pathname])                    // triggers on every route change

  if (loader) {
    return (
      <div 
      style={{display: "flex", justifyContent: "center", alignItems: "center",marginTop:250}}
      className="loader-container">
     <ThreeDots
height="100"
width="100"
color='white'
visible={true}
/>
      </div>
    )
  }

  return (
    <>
      <MenuBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/skill' element={<Skill />} />
        <Route path='/project' element={<Project />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />        
    </BrowserRouter>
  )
}

export default App