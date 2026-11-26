import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    categoryName:{
        type:String,
        required:true,
        unique:true
    },
    createdAt:{
        type:Date,
        default:new Date(Date.now())
    }
})

const category = mongoose.model("Category",categorySchema)
export default category