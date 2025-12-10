import express from "express"
import dotenv from "dotenv"
import connectDB from "./db/db.js"
import authRouter from "./routes/auth.routes.js"

const app = express()
dotenv.config()
app.use(express.json())

app.use("/home",(req,res)=>{
    res.send("welcome to home")
})

app.use("/auth",authRouter)
connectDB()
app.listen(process.env.PORT,()=>{
    console.log("server is running on 4000")
})