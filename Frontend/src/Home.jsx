import React from 'react'
import { FiMail, FiLinkedin, FiGithub } from "react-icons/fi";
import Aos from 'aos'
import './Home.css'
import logo from '../src/assets/HR.png'
import MenuBar from './Navbars/MenuBar';
import {useEffect }from 'react'
function Home() {
   useEffect(()=>{
     Aos.init({
      duration:600
     }) 
    },[])
  return (
   

    <div>

      <div className="container ">
        <div className="row">
          <div className="col-12 pt-3 mt-5 col-md-6 d-none d-md-block ">
            <div data-aos='fade-right'
            className="banner-section-1 ">
              <p   className="banner-header mt-5">
                MERN Stack Developer
              </p>
              <h1  className="banner-sub-header">
                Hello,I'm <br></br>
                <span  className='home-span mx-1'>
                   Harish
                </span>
              </h1>
              <p className="banner-description">
                Dedicated 3rd-Year Computer Science student at Jeppiaar Engineering College specializing in frontend development. Skilled in building responsive, user-friendly web applications and passionate about leveraging technology to solve real-world challenges.
                </p>
                <div className="btn-section d-flex">
                  <div className="btn-banner">
                     <button className="banner-btn">
                        <a href="/Frontend/public/resume.pdf">
                        Download CV
                        </a>
                      </button>
                  </div>

                <div className="btn-banner-container">
                   <ul
                   className='btn-link d-flex'>
                    < li
                    className='btn-link-item'>
                      <a href="https://github.com/hariox-code" target='_blank'><FiGithub /></a>
                    </li>
                    <li  className='btn-link-item'>
                      <a href="https://www.linkedin.com/in/harish-rajasekar20/" target='_blank'><FiLinkedin /></a>
                    </li>
                    <li  className='btn-link-item'>
                      <a href="mailto:harish62111@gmail.com"><FiMail /></a>
                    </li>
                  </ul>
                 </div>
              </div>
            </div>
          </div>
          <div data-aos="fade-left"
          className="col-md-6 mt-5 text-center d-md-block d-none">
             <img className='banner-img' src={logo} alt="img" srcset="" />
          </div>



          <div className="col-12 d-md-none">
             <div
            className="banner-section-1 text-center">
              <p  className="banner-header mt-5 ">
                MERN Stack Developer
              </p>
              <img  className='banner-img' src={logo} alt="img" srcset="" />
              <h6 className="banner-sub-header mt-3">

                Hello,I'm Harish<br></br>
                <span  className='home-span mx-1 '>
                   Rajasekar
                </span>
              </h6>
              <p className="banner-description mt-3">
                Dedicated 3rd-Year Computer Science student at Jeppiaar Engineering College specializing in frontend development. Skilled in building responsive, user-friendly web applications and passionate about leveraging technology to solve real-world challenges.</p>
                <div className="btn-section">
                  <div className="btn-banner text-center">
                     <button
                  
                      className="banner-btn">
                        <a href="/Frontend/public/resume.pdf" download>
                          Download Cv
                        </a>
                      </button>
                  </div>

                <div className="btn-banner-container mt-3 d-flex justify-content-center">
                   <ul initial={{opacity:0}}
              animate={{opacity:1}}
              transition={{ease:"easeInOut", duration:1.4}}
                   className='btn-link d-flex'>
                    < li
                    className='btn-link-item'>
                      <a href="https://github.com/hariox-code" target='_blank'><FiGithub /></a>
                    </li>
                    <li  className='btn-link-item'>
                      <a href="https://www.linkedin.com/in/harish-rajasekar20/"><FiLinkedin /></a>
                    </li>
                    <li  className='btn-link-item'>
                      <a href="mailto:harish62111@gmail.com" target='_blank'><FiMail /></a>
                    </li>
                  </ul>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home




























/*import React from 'react'
import { FiMail, FiLinkedin, FiGithub } from "react-icons/fi";
import {motion} from 'framer-motion'
import './Home.css'
function Home() {
  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-12 mt-5 col-md-6 d-none d-md-block">
            <div
            className="banner-section-1">
              <motion.p 
              initial={{opacity:0, y:0}}
              animate={{opacity:1,y:5}}
              transition={{ease:"easeInOut", duration:0.8}}
              className="banner-header mt-5">
                Frontend Developer
              </motion.p>
              <motion.h1 
              initial={{opacity:0, y:0}}
              animate={{opacity:1 , y:1}}
              transition={{ease:"easeInOut", duration:1.5}}
              className="banner-sub-header">
                Hello,I'm <br></br>
                <motion.span 
                   initial={{opacity:0, y:0}}
              animate={{opacity:1 , y:1}}
              transition={{ease:"easeInOut", duration:1.5}}
                className='span-text mx-1'>
                      Harish
                </motion.span>
              </motion.h1>
              <motion.p
              initial={{opacity:0}}
              animate={{opacity:1}}
              transition={{ease:"easeInOut", duration:2}}
              className="banner-description">
                Dedicated 3rd-Year Computer Science student at Jeppiaar Engineering College specializing in frontend development. Skilled in building responsive, user-friendly web applications and passionate about leveraging technology to solve real-world challenges.</motion.p>
                <div className="btn-section d-flex">
                  <div className="btn-banner">
                     <motion.button
                     initial={{opacity:0}}
              animate={{opacity:1}}
              transition={{ease:"easeInOut", duration:2.2}}
                      className="banner-btn">
                        Download Cv
                      </motion.button>
                  </div>

                <div className="btn-banner-container">
                   <ul className='btn-link d-flex'>
                    < li
                    className='btn-link-item'>
                      <a href="#"><FiGithub /></a>
                    </li>
                    <li  className='btn-link-item'>
                      <a href="#"><FiLinkedin /></a>
                    </li>
                    <li  className='btn-link-item'>
                      <a href="#"><FiMail /></a>
                    </li>
                  </ul>
                 </div>
              </div>
            </div>
          </div>
          <div className="col-12 mt-5 d-md-block d-none">
             <img src="https://imgs.search.brave.com/pKS8LbirH8VyXOuOZ3JSbJyc7JXTWS2hpYmm_tpM5-k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly82NC5t/ZWRpYS50dW1ibHIu/Y29tLzNlMzI3NmVj/MDgwYWI5MjA3ZDY2/YzNkOGMzY2QyYWM1/L3R1bWJscl9wcjN6/aHBYNmRvMXRhd244/dW8xXzEyODAuanBn" alt="img" srcset="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
*/