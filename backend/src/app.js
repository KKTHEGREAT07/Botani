import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import axios from 'axios'

dotenv.config()

const PORT = process.env.PORT 
const FRONTEND_URL = process.env.FRONTEND_URL?.replace(/\/?$/, "")
const ML_API_URL = process.env.ML_API_URL?.replace(/\/?$/, "")

const corsOptions = {
    origin: FRONTEND_URL || true,
    methods: "*",
    allowedHeaders: ['Content-Type', 'Authorization']
}

const app = express()

app.use(cors(corsOptions))
app.use(express.json())

import uploadRouter from './routes/uploadRouter.js'
import diseases from './data/diseases.js'

app.use('/upload',uploadRouter)

app.get('/supported-plants', (req, res) => {
    const plants = Object.keys(diseases).filter((plant) => plant !== 'unknown')
    res.json({ plants: plants.sort() })
})

app.get('/ml-status', async (req, res) => {
    if (!ML_API_URL) {
        return res.status(503).json({ status: 'offline', error: 'ML_API_URL is not configured' })
    }

    try {
        const response = await axios.get(ML_API_URL, { timeout: 2000, validateStatus: null })
        if (response.status >= 200 && response.status < 500) {
            return res.json({ status: 'online' })
        }
        return res.status(503).json({ status: 'offline', error: 'ML backend returned bad status' })
    } catch (error) {
        return res.status(503).json({ status: 'offline', error: error.message || 'Unable to reach ML backend' })
    }
})

app.get('/',(req,res)=>{
    res.json({msg: "api running"})
})
app.listen(PORT,()=>{
    console.log("Server Running")
})