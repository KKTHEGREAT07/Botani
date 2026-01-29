import multer from "multer";
// import path from "path";
// import fs from "fs";

// const uploadDir = path.join(process.cwd(), "uploadedImages");

// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./uploadedImages/")
    },
    filename: function (req, file, cb) {
      
      cb(null, file.originalname)
    }
  })

export const upload = multer({
    storage,
})