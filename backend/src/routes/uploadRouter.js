import { Router } from "express"
import {upload} from "../middlewares/multerMiddleware.js"
import axios from "axios"
import FormData from "form-data"
import dotenv from "dotenv"

dotenv.config()

const ML_API_URL = process.env.ML_API_URL
const router = Router()

router.post("/upload-image", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" })
    }

    const formData = new FormData()
    formData.append(
    "image",
    req.file.buffer,
    req.file.originalname
    )

    const response = await axios.post(
      `${ML_API_URL}/identify`,
      formData,
      {
        headers: formData.getHeaders(),
      }
    )

    res.json(response.data)

  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "ML service failed" })
  }
})

export default router