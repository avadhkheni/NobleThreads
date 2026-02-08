const express = require("express")
const dotenv = require("dotenv")
const connectDB = require("./src/config/db");
const cors = require("cors")
const app = express()

dotenv.config();

const PORT = process.env.PORT || 5000
const MONGODB_URL = process.env.MONGODB_URL;

connectDB(MONGODB_URL);
app.ues(cors())
app.use(express.json())

const registerRoutes = require("./src/routes/RegistrationRoutes")

app.use("/register",registerRoutes)

app.listen(PORT,()=>{
    console.log(`Server is Live....${PORT}`)
})
 