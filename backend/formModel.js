
import mongoose from "mongoose"

export let message= new mongoose.Schema({ 
   name:{
    type:String,
    required:[true,"Enter Your Name"],
    minLength:[4,"Name Should Contain Atleast Four Charcters"],
    maxLength:[30,"Name should Contain Fewer than Thirty Characters"]
   },
   email:{
    type:String,
    required:[true,'Enter Your Email']
    ,unique :true
},
   subject:{
     type:String,
     required:[true,"Subject"]    
},
   message:{
     type:String,
     required:true
   }
})

let user= mongoose.model("user",message)

export default user