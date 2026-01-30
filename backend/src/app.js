import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const PORT = process.env.PORT 
const FRONTEND_URL = process.env.FRONTEND_URL

const corsOptions = {
    origin: FRONTEND_URL,
    methods: "*",
    allowedHeaders: ['Content-Type', 'Authorization']
}

const app = express()

app.use(cors(corsOptions))
app.use(express.json())

import uploadRouter from './routes/uploadRouter.js'

app.use('/upload',uploadRouter)

app.get('/',(req,res)=>{
    res.json({msg: "api running"})
})
app.listen(PORT,()=>{
    console.log("Server Running")
})