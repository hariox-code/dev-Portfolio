import React from 'react'
import './Experience.css'
import Aos from 'aos'
import {useEffect} from 'react'
function Experience() {
    useEffect(()=>{
       Aos.init({
        duration:400
       })
    },[])
 let experience=[
    {
        duration:"Nov-Dec 2024",
        role:"Web Developement",
        offer:"Intenship",
        company:"Prodigy Info Tech.."
    }
 ]
    return (
    <div>
      <div data-aos="fade-right" className="container">
        <div className="row">
            <div className="col-12">
                <div className="experience-container pt-5">
                    <h1 className='experience-header'>
                        My <span className='home-span'>Experience</span>
                    </h1>
                    <p className='tech-description'>Completed my schooling and currently pursuing my degree, both of which have shaped my technical abilities, critical thinking, and a passion for continuous growth</p>
                    {experience.map((exp,index)=>{
                        return   <div className="experience-box" key={index}>
                            <p className='mb-3 experience-date'>{exp.duration}</p>
                            <h3 className='mb-2'>{exp.role}</h3>
                            <h5 className='mb-3'>{exp.offer}</h5>
                            <p>{exp.company}</p>
                        </div>
                    })}
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Experience
