const mongoes = require("mongoose")

const Schema = new mongoes.Schema({
     username:{
        type:String,
        required:true
     },
     email:{
        type:String,
        required:true,
        unique:true
     },
     password:{
        type:String,
        required:true,
     },
     createdAt:{
        type:Date,
        default:Date.now
     }
}) 

const userSchema =mongoes.model("User",Schema);


module.exports = userSchema