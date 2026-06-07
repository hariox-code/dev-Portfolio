import React from 'react'
import "./Education.css"
import Aos from 'aos'
import {useEffect} from 'react'
function Education() {
    useEffect(()=>{
         Aos.init({
           duration:400
               })
      },[])
    let contents=[
        {
            date:"2023-2027",
            insituteName:"Jeppiaar Engineering College",
            course:"B.E Computer Science"
        },
         {
            date:"2023",
            insituteName:"N.S.N Matriculation School",
            course:"Senior Secondary School"
        },
    ]

    return (
    <div>
      <div data-aos='fade-right' className="container">
        <div className="row">
            <div className="col-12">
                <div className="education-content-container pt-5">
                    <h1 className='edu-head'>My <span className='home-span'>Education</span></h1>
                    <p className='tech-description'>With hands-on experience in frontend development, I have honed my ability to create responsive and user-focused digital solutions</p>
                    <div className="education-container mb-4 d-flex">
                        {contents.map((contents,index)=>{
                            return <div className="education-box" key={index}>
                                <p className='content'>{contents.date}</p>
                                <h5 className='content-head'>{contents.insituteName}</h5>
                                <p className='content-sub-head'>{contents.course}</p>
                            </div>
})}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Education
