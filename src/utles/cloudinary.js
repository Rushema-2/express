import {v2 as cloudinary} from "cloudinary"
import dotenv from "dotenv"

dotenv.config()
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_FEY,
    api_secret: process.env.API_SCRETE,
    secure: true
})

export default cloudinary;