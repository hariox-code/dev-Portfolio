<<<<<<< HEAD
import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import User from "./formModel.js"
import bcrypt from 'bcrypt'
import dotenv from "dotenv";

dotenv.config();


const app = express()
app.use(express.json())
app.use(cors())



mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB connected"))
.catch((e) => console.log(e.message))

app.get("/", async (req, res) => {
  try {
    const { search_q = "" } = req.query

    const data = await User.find({
      $or: [
        { name: { $regex: search_q, $options: "i" } },
        { email: { $regex: search_q, $options: "i" } },
        { subject: { $regex: search_q, $options: "i" } },
        { message: { $regex: search_q, $options: "i" } }
      ]
    })

    res.status(200).send({
      message:"User Has been found",
      data:User
    })
  } catch (e) {
    res.status(500).send(e.message)
  }
})

// POST
app.post("/contact", async (req, res) => {
  try {
    let {name,email,subject,message}=req.body
    console.log(req.body)
    const newMessage = new User({
      name,
      email,
      subject,
      message
    })

    await newMessage.save()
    console.log(newMessage);
   setTimeout(()=>{
      res.status(200).send({
      message:"Message has been Send",
      data:newMessage
    })
   },3000) 

  } catch (e) {
    res.status(500).send(e.message)
  }
})

let PORT=3000;

app.listen(PORT,()=>{
  console.log(`server run at http://localhost:${PORT}` ); 
})
=======
import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import User from "./formModel.js"
import bcrypt from 'bcrypt'
const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/Portfolio")
.then(() => console.log("DB connected"))
.catch((e) => console.log(e.message))

app.get("/", async (req, res) => {
  try {
    const { search_q = "" } = req.query

    const data = await User.find({
      $or: [
        { name: { $regex: search_q, $options: "i" } },
        { email: { $regex: search_q, $options: "i" } },
        { subject: { $regex: search_q, $options: "i" } },
        { message: { $regex: search_q, $options: "i" } }
      ]
    })

    res.status(200).send({
      message:"User Has been found",
      data:User
    })
  } catch (e) {
    res.status(500).send(e.message)
  }
})

// POST
app.post("/contact", async (req, res) => {
  try {
    let {name,email,subject,message}=req.body
    console.log(req.body)
    const newMessage = new User({
      name,
      email,
      subject,
      message
    })

    await newMessage.save()
    console.log(newMessage);
   setTimeout(()=>{
      res.status(200).send({
      message:"Message has been Send",
      data:newMessage
    })
   },3000) 

  } catch (e) {
    res.status(500).send(e.message)
  }
})

let PORT=3000;

app.listen(PORT,()=>{
  console.log(`server run at http://localhost:${PORT}` ); 
})
>>>>>>> afec273e68b4a3280c6b85a3912c2c7ba152f9b4
