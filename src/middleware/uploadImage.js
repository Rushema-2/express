import  multer from "multer"
import path from "path"

const storage = multer.diskStorage({
    destination: "upload/",
    filename: (req,fille,cb)
})





