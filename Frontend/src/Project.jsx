import React from 'react'
import './Project.css'
import { FiLink,FiCode } from "react-icons/fi"
import MenuBar from './Navbars/MenuBar'
import {useEffect} from 'react'
import Aos from 'aos'
function Project() {
   useEffect(()=>{
        Aos.init({
          duration:400
              })
     },[]) 
  let projects=[
    {
      "Image":"https://imgs.search.brave.com/7pSl0pHkEDfd5TggUsWE6yAEHFHAgkuMl-oXjYxyMtE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM1/NDg5ODU4MS9waG90/by9zaG90LW9mLWEt/eW91bmctYnVzaW5l/c3NtYW4tdXNpbmct/YS1sYXB0b3AtaW4t/YS1tb2Rlcm4tb2Zm/aWNlLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1kREROY3ZJ/b0ctNFZkTzAxWmxF/TnFPREJvTm9jVDQz/NHZJRnAwZHV1VFpN/PQ",
      "techStack":"React Js Express Js Mongo DB",
      "title":"Portfolio",
      "description":"Developed my personal portfolio using React Js,Expree Js,Mongo DB, showcasing my projects, skills, and responsive design expertise with a modern layout"
    }
  ]
  return (
    <div>
   
        { <div className="container">
              <div className="row">
                <div  
                 className="col-12 m-auto text-center">
                  <h1 data-aos="fade-down"
                  className="project-head">My
                    <span className='mx-2 project-span'>Projects</span>
                  </h1>
                  <p data-aos="fade-down"
                  className="description">Developed dynamic, user-friendly websites and web applications focused on responsive design and seamless user experiences. Leveraged modern frontend technologies to deliver scalable and visually appealing solutions</p>
                </div>

                {projects.map((list,index)=>(
                              <div className="col-12" key={index}>
                  <div data-aos="fade-down"
                  className="box">
                    <img src={list.Image} 
                    className='project-img' alt="img" />
                    <div className="content-container">
                    <p className='sub-head'>
                      {list.techStack}
                    </p>
                    <h6 className='project-sub-head'>{list.title}</h6>
                    <p className='description'>{list.description}</p>
                    <button className='live-btn'> 
                       <a href="http://localhost:5173/" target='_blank'>
                         <FiLink /> Live Demo
                       </a>
                 </button>
                    <button className='demo-btn mx-2'> 
                       <a href="" target='_blank'>
                       <FiCode /> View Code
                       </a>
                    </button>
                    </div>
                  </div>
                 </div>
                ))}
              </div>
          </div>}
    </div>
  )
}

export default Project
