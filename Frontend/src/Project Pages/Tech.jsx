import React from 'react'
import './Tech.css'
import { FiMail, FiLinkedin, FiGithub } from "react-icons/fi";
import { FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaNodeJs, FaFigma } from "react-icons/fa";
import { SiMongodb, SiZapier,SiMake,SiExpress, SiJavascript, SiTailwindcss } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { Tooltip } from "react-tooltip";
import Aos from 'aos'
import {useEffect} from 'react'
function Tech() {
 useEffect(()=>{
      Aos.init({
        duration:400
            })
   },[])  
    let skills=
    [
        {name:"HTML",icon:FaHtml5},
        {name:"CSS",icon :FaCss3Alt},
        {name:"Bootstrap",icon:FaBootstrap},
        {name:"Tailwind CSS",icon:RiTailwindCssFill},
        {name:"Javascript",icon :SiJavascript},
        {name:"React Js",icon :FaReact},
        {name:"Express Js",icon:SiExpress},
        {name:"Mongo Db",icon:SiMongodb},
        {name:"Figma",icon :FaFigma},
        {name:"Make.com",icon :SiMake},
        {name:"Zapier",icon :SiZapier},
  
    ]
  return (
    <div>
    <div data-aos='fade-right' className="continer">
        <div className="row">
            <div className="col-12 col-md-12 col-sm-12  d-md-block ">
                <div className="tech-header-container pt-5">
                  <h1 className='tech-head'>My <span className='home-span'>Skills</span></h1>
                  <p className='tech-description'>Using these skillsets has made me proficient in crafting responsive designs, enhancing user experiences, and delivering innovative digital solutions with precision</p>
                </div>
                <div className="tech-container pt-3">
                        {skills.map((skill,index)=>{
        let Icon=skill.icon
        return  <div className="tech-box" key={index}>
        <Icon className='icons' 
         data-tooltip-id="my-tip" 
        data-tooltip-content={skill.name}
        size={40}/>

        <Tooltip id="my-tip" 
        style={{
    backgroundColor: "#00ff99",
    color: "#101010",
    padding: "0px",
    borderRadius: "4px",
    fontSize: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    fontFamily:"sans-serif",
    fontWeight:"bold",
    transition:"ease-in-out",
  }}
        />
        </div>
        
        })}
              </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Tech
