
import express from "express"
import { MongoClient } from "mongodb"
import cors from "cors"
import bcrypt from 'bcrypt'
import dotEnv from "dotenv";
import user from './formModel.mjs'
dotEnv.config();

const app = express()
app.use(express.json())
app.use(cors())


let PORT=process.env.PORT
let MONGO_URL=process.env.MONGO_URL

let host=new MongoClient(MONGO_URL)


host.connect()
.then(() => console.log("DB connected"))
.catch((e) => console.log(e.message))

//CREATE API
app.get("/", async (req, res) => {
  try {
    const { search_q = "" } = req.query

    const data = await user.find({
      $or: [
        { name: { $regex: search_q, $options: "i" } },
        { email: { $regex: search_q, $options: "i" } },
        { subject: { $regex: search_q, $options: "i" } },
        { message: { $regex: search_q, $options: "i" } }
      ]
    })

    res.status(200).send({
      message:"User Has been found",
      data:user
    })
  } catch (e) {
    res.status(500).send(e.message)
  }
})

// POST
// POST with MongoClient
app.post("/contact", async (req, res) => {
  try {
    let { name, email, subject, message } = req.body
    console.log("Body received:", req.body)

    const db = host.db("Portfolio")      
    const collection = db.collection("users") 

    const result = await collection.insertOne({ name, email, subject, message })

    console.log("Saved!", result)
    res.status(200).json({
      message: "Message has been Sent",
      data: result
    })
  } catch (e) {
    console.log("ERROR:", e.message)
    res.status(500).json({ error: e.message })
  }
})

app.listen(PORT,()=>{
  console.log(`server run at http://localhost:${PORT}` ); 
})