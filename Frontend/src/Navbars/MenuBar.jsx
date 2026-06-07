import React from 'react'
import {Link, NavLink} from "react-router-dom"
import { FiMenu, FiX } from "react-icons/fi";

import './MenuBar.css'
import Sidebar from '../Navbars/Sidebar';
import { useState } from 'react';
import { motion,easeIn } from 'framer-motion';

function MenuBar() {
 let [show,setShow]=useState(false)

 function change(){
  setShow(last => !last)
 }
  return (
    <div>
     <div className="container">
       <nav>
        <h1 className="navbrand">H
            <span className='spanText'>R</span>
        </h1>
        <ul className="navitem" >
            <li>
                <NavLink to="/" className="navlink" 
                >Home
                </NavLink>
            </li>
            <li>
                 <NavLink to="/skill" 
              
                 className="navlink">Skill</NavLink>
            </li>
            <li>
                 <NavLink to="/project" 
                  
                 
                className="navlink">Project</NavLink>
            </li>
              <li>
                 <NavLink to="/contact" 
                className="navlink">Contact</NavLink>
            </li>
        </ul>
        <div className='d-flex'>
            <button className='downloadBtn mx-2'>
              <a href="/Frontend/public/resume.pdf" download>
               Download CV
              </a>
            </button>
            <motion.button   
            initial={{ x: -100, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             exit={{ x: -100, opacity: 0 }} 
      transition={{ duration: 0.4 ,ease:"easeInOut"}}
             style={{color:show ? "#ffff":"#00c189"}}
            onClick={change} 
            className='toggleBtn mx-2 d-sm-block d-md-none'>
             {show ? <FiX /> : <FiMenu />}
            </motion.button> 
             {show && <Sidebar />}
             
        </div>
       </nav>
     </div>

    </div>
  )
}

export default MenuBar
