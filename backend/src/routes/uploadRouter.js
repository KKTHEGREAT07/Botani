import { Router } from "express"
import {upload} from "../middlewares/multerMiddleware.js"

const router = Router()

router.route('/upload-image').post(upload.single('file'),(req,res)=>{
    console.log(req.file)
    res.json({mesg:"image uploaded"})
})

export default router