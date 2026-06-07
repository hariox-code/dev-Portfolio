import React, { useState } from 'react'
import './Skill.css'
import Tech from '../Project Pages/Tech'
import Experience from '../Project Pages/Experience'
import Education from '../Project Pages/Education'
import Aos from 'aos'
import {useEffect} from 'react'
function Skill() {
  useEffect(()=>{
       Aos.init({
         duration:400
             })
    },[])
  const [activeBtn, setActiveBtn] = useState("skills") // default active

  return (
    <div>
      <div data-aos='fade-right' className="container">
        <div className="row">
          <div className="col-12 col-md-5">
            <div className="btn-container d-flex justify-content-center pt-5 mt-5">
              <div className="btn-box">
                <h1 className='skill-head'>Why Hire
                  <span className='skill-span mx-2'>Me ?</span>
                </h1>
                <p className='banner-description'>
                  I deliver innovative, impactful solutions with precision and passion.
                </p>

                <div className="skill-btn-container d-flex flex-column">
                  <button
                    onClick={() => setActiveBtn("skills")}
                    className={activeBtn === "skills" ? "skillBtnHover" : "skillBtn"}
                  >
                    Skills
                  </button>

                  <button
                    onClick={() => setActiveBtn("education")}
                    className={activeBtn === "education" ? "edBtnActive" : "edBtn"}
                  >
                    Education
                  </button>

                  <button
                    onClick={() => setActiveBtn("experience")}
                    className={activeBtn === "experience" ? "expBtnActive" : "expBtn"}
                  >
                    Experience
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-7">
            {activeBtn === "skills"     && <Tech />}
            {activeBtn === "education"  && <Education />}
            {activeBtn === "experience" && <Experience />}
            {activeBtn === "loader" && <Loader />}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Skill