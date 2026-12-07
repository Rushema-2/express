import Image from "../models/imageModel.js";
import { StatusCodes } from "http-status-codes";
import cloudinary from "../utles/cloudinary.js";


const uploadImage = async (req, res) => {
    try{
        if(!req, file){
            return res.status(StatusCodes.BAD_REQUEST).json({
                success: false,
                message: "pleasse provede an image"
            });
        }
        const result = await cloudinary.uploader.upload(req.file.path,{
            folder: "uploaded-images"
        });
        const image = new image({
            image:{
                public_id: result.public_id,
                url: result.secure_url
            } 
        });
        await image.save();
         return res.status(StatusCodes.CREATED).json({
            success: true,
            message: "Image uploaded successfully",
            data: image
         });
    }catch (error){
        console.log(error)
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Error uploading image"
        });
    }
};

export {uploadImage};