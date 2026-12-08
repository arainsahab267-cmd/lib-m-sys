import multer from 'multer'
import path from "path"
import fs from "fs"
import { fileURLToPath } from 'url'

const file = fileURLToPath(import.meta.url)
const dir = path.dirname(file)

// all book images are saved in backend/uploads/images
export const imagePath = path.join(dir, "..", "uploads/images")

const storage = multer.diskStorage({
    destination: (req, file, next) => {
        if (!fs.existsSync(imagePath)) {
            fs.mkdirSync(imagePath, { recursive: true })
        }
        return next(null, imagePath)
    },
    filename: (req, file, next) => {
        return next(null, `${Date.now()}_${file.originalname}`)
    }
})

const upload = multer({ storage })
export default upload
