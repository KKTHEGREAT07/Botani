import { Router } from "express"
import {upload} from "../middlewares/multerMiddleware.js"
import axios from "axios"
import FormData from "form-data"
import dotenv from "dotenv"
import diseases from "../data/diseases.js"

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

    console.log(response.data)

    const findKey = (obj, target) => {
      if (!obj || !target) return null
      const t = String(target).toLowerCase().replace(/[_\s]+/g, "")
      return (
        Object.keys(obj).find(
          (k) => k.toLowerCase().replace(/[_\s]+/g, "") === t
        ) || null
      )
    }

    const responseData = response.data
    if (
      responseData &&
      typeof responseData === "object" &&
      !Array.isArray(responseData) &&
      ("recognised" in responseData || "plant_code" in responseData || "confidence" in responseData)
      ) {
      const plantCode = responseData.plant_code || "unknown___unknown"

      const [speciesRaw, diseaseRaw] = plantCode.split("___")

      const confidence = responseData.confidence ?? null

      const speciesKey =
        findKey(diseases, speciesRaw) ||
        findKey(diseases, speciesRaw.replace(/_/g, " ")) ||
        "unknown"
      const speciesObj = diseases[speciesKey] || diseases.unknown
      const diseaseKey =
        findKey(speciesObj, diseaseRaw) ||
        findKey(speciesObj, diseaseRaw.replace(/_/g, " ")) ||
        findKey(speciesObj, diseaseRaw.toLowerCase()) ||
        "unknown"
      const info = speciesObj[diseaseKey] || speciesObj.healthy || diseases.unknown.unknown

      return res.json({
        plant: speciesRaw || "unknown",
        disease: String(diseaseRaw).replace(/_/g, " "),
        confidence,
        info,
        raw: responseData,
      })
    }

    let mlText = ""
    if (typeof response.data === "string") {
      mlText = response.data
    } else if (response.data && typeof response.data.prediction === "string") {
      mlText = response.data.prediction
    } else if (response.data && typeof response.data.result === "string") {
      mlText = response.data.result
    } else {
      try {
        mlText = JSON.stringify(response.data)
      } catch (e) {
        mlText = String(response.data)
      }
    }

    console.log(mlText)
    const parts = mlText.split("__")
    const speciesRaw = parts[0] || "unknown"
    const diseaseRaw = parts[1] || "unknown"

    const speciesKey =
      findKey(diseases, speciesRaw) ||
      findKey(diseases, speciesRaw.replace(/_/g, " ")) ||
      "unknown"
    const speciesObj = diseases[speciesKey] || diseases.unknown

    const diseaseKey =
      findKey(speciesObj, diseaseRaw) ||
      findKey(speciesObj, diseaseRaw.replace(/_/g, " ")) ||
      findKey(speciesObj, diseaseRaw.toLowerCase()) ||
      "unknown"

    const info = speciesObj[diseaseKey] || speciesObj.healthy || diseases.unknown.unknown

    res.json({
      plant: speciesRaw,
      disease: String(diseaseRaw).replace(/_/g, " "),
      info,
      raw: response.data,
    })

  } catch (err) {
    console.error("uploadRouter error:", err?.response?.data || err.message || err)
    const message = err?.response?.data?.detail || err?.response?.data?.error || err.message || "ML service failed"
    res.status(500).json({ error: message })
  }
})

router.get("/supported-plants", (req, res) => {
  const plants = Object.keys(diseases).filter((plant) => plant !== "unknown")
  res.json({ plants: plants.sort() })
})

export default router