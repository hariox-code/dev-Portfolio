import React from 'react'
import "./Contact.css"
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub,FaPhone,FaEnvelope, FaLinkedin, FaWhatsapp } from "react-icons/fa"
import { useState } from 'react';
import {Comment} from 'react-loader-spinner'
import MenuBar from '../src/Navbars/MenuBar';
import {useEffect} from 'react'
import Aos from 'aos'
function Contact() {
 useEffect(()=>{
    Aos.init({
         duration:400
             })
            },[]
 )
 
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [subject, setSubject] = useState("");
const [message, setMessage] = useState("");


function postRequest(e) {
  e.preventDefault()
     let options={
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "accept":"application/json"
        },
        body:JSON.stringify({name,email,subject,message})
    } 
    fetch("https://your-backend-url.onrender.com/contact",options)
   .then((response)=>{
    return response.json()
   })
   .then((jsonData)=>{
    console.log(jsonData)
      setName("");
      setEmail("");
     setSubject("");
    setMessage("");
   }).catch((e)=>{
    console.log(e.message)
   })
  
   
 
}

  return (
    <div>
      <div className="container">
        <div className="row">
            <div className="col-12">
                <div 
                className="header">
                    <h1 data-aos="fade-down" className='contact-header'>Let’s Create Something <span className='home-span'>Impactful</span></h1>
                </div>
            </div>

            <div data-aos="fade-right" className='col-12 col-md-6 order-md-1 order-2'>
           <div className="contact-links mt-5 pt-5">
             <h1 
             className='form-header'>Contact <span className='home-span'>Information</span></h1>
            
            <div className="contact-box">
                <div   className=' d-flex mb-3 mt-5'>
                  <div className='icon-box'>
                    <FiMail  size={25}/>
                  </div>
                  <div className='link-box'>
                    <p className='contact-links-head ml-5'>harish62111@gmail.com</p>
                </div>
               </div>

                   <div 
                   className=' d-flex mb-3'>
                  <div className='icon-box'>
                    <FiPhone  size={25}/>
                  </div>
                  <div className='link-box'>
                    <p className='contact-links-head ml-5'>+91 9043469276</p>
                  </div>
                </div>

                   <div 
                   className=' d-flex mb-3'>
                  <div className='icon-box'>
                    <FiMapPin  size={25}/>
                  </div>
                  <div className='link-box'>
                    <p className='contact-links-head ml-5'>CHENNAI,TN</p>
                  </div>
                </div>

            </div>

            <div className="social-box">
              <p  className='social-head'>Social Links :</p>


              <div className="social-links d-flex">

                 <div  className="social-item">
                  <a href="https://www.instagram.com/_hariox.ox_" target='_blank'>
                  <FaInstagram />
                  </a>
                 </div>

                  <div  className="social-item">
                    <a href="https://github.com/hariox-code" target='_blank'>
                     <FaGithub />
                    </a>
                 </div>

                  <div   className="social-item">
                   <a href="https://www.linkedin.com/in/harish-rajasekar20/" target='_blank'>
                    <FaLinkedin />
                    </a>
                 </div>
                     
                     <div   className="social-item">
                  <a href="https://wa.me/9043469276" target='_blank'>
                    <FaWhatsapp />
                  </a>
                 </div>

              </div>
            </div>
           </div>
            </div>



         <div data-aos="fade-left" className="col-12 col-md-6 d-flex justify-content-center order-1 order-md-2">
                <div  className="contact-container pt-5 mt-5">
                           <div className="contact-box ">
                            <h6 className='form-header mb-4'>Just Say <span className='home-span'>Hii!</span></h6>
                        <form onSubmit={postRequest}>
                             <div className="row mb-3">
                   <div className="col-md-6">
            <label className="form-label">Your Name<span className='home-span'>*</span> :</label>
            <input type="text" className="form-control mb-3" placeholder="Your Name" value={name} onChange={(e)=>setName(e.target.value)} required/>
          </div>

          <div className="col-md-6">
            <label className="form-label">Your Email<span className='home-span'>*</span> :</label>
            <input type="email" className="form-control" placeholder="Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Subject<span className='home-span'>*</span> :</label>
          <input type="text" className="form-control" placeholder='Subject'value={subject} onChange={(e)=>setSubject(e.target.value)} required/>
        </div>

        <div className="mb-4">
          <label className="form-label">Your Message<span className='home-span'>*</span> :</label>
          <textarea className="form-control" rows="3" placeholder='Your Message' value={message} onChange={(e)=>setMessage(e.target.value)} required></textarea>
        </div>

        <button type='submit'
        className="form-btn">
          Send Message 
        </button>
         </form>
         </div>
                </div>         
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
 

  
