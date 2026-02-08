const mongoes = require("mongoose")

const connectDB = async (MONGODB_UR)=>{
    try{
        await mongoes.connect(MONGODB_UR)
        console.log(`Mongodb Connected Succesfully`)
    }catch(error){
        console.error(`Mondodb Connection Failde${error}`)
        process.exit(1)
    }
}
module.exports = connectDB