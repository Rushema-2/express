import  multer from "multer"
import path from "path"

const storage = multer.diskStorage({
    destination: "upload/",
    filename: (req,file,cb)=>{
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
})
 const fileFilter = (req, file,cb)=>{
    if(file.mimetype.startsWith("image/")){
        cb(null,true)

    }else{
        cb(new Error("only image files area allowed!"),false)
    }
 }

 const upload = multer({storage,fileFilter})

 export default upload





