import React from 'react'
import { Link } from 'react-router-dom'
import {motion} from 'framer-motion'
import './Sidebar.css'
function Sidebar() {
  return (
    <div>

          <motion.div
      initial ={{opacity:0,x:-100}}
      animate ={{opacity:1,x:0}}
      transition={{duration:0.9 , ease:"easeInOut"}}
      exit={{opacity:0,x:-100}}
      className="nav-container">
        <div className="sidebar">
         
            <ul className="navsidebar">
                <li>
                    <Link to="/" className="navsideitem">Home</Link>
                </li>
                 <li>
                    <Link to="/skill" className="navsideitem">Skill</Link>
                </li>
                 <li>
                    <Link to="/project" className="navsideitem">Project</Link>
                </li>
                <li>
                  <Link to="/contact" className='navsideitem'>Contact</Link>
                </li>
            </ul>
        </div>
      </motion.div>  

        
    </div>
  )
}

export default Sidebar
