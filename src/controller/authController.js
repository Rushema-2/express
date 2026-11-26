import { compare } from "bcrypt"
import User from "../models/user.js"
import { hashPassword,comparePassword } from "../utles/passwordUtles.js"
import { StatusCodes } from "http-status-codes"
import jwt from "jsonwebtoken"

class Controller{
   static signup = async(req,res)=>{
        const {fullName,email,phone,password}= req.body
    try {
         const encryptedPassword = await hashPassword(password)

        



const user = await User.create({fullName,email,phone,password:encryptedPassword})
if(!user){
    return res.status(400).json({status:"error",message:"Fail to create account"})
}else{
    return res.status(201).json({status:"ok",message:"user successfully connect",user})

}
    }catch (error){
        console.log(error)
        return res.status(500).json({status:"error",message:`error is ${error}`})
    }
{

}}


static login = async (req,res)=>{
    try{
        const user = await User.findOne({email:req.body.email})
        if(!user){
            return res.status(StatusCodes.UNAUTHORIZED).json({
                success:false,
                message:"Invalid email or password"
            })
        }else{
            const vefiedPassword = await comparePassword(req.body.password,user.password)
            if(!vefiedPassword){
                return res.status(StatusCodes.UNAUTHORIZED).json({
                    success:false,
                    message:"Invalid email or password"
                })
            }else{
                const userInfo={
                    id:user._id,
                    role:user.role
                }
                 const token = jwt.sign(userInfo,process.env.SCRET_KEY,{expiresIn:"1d"})
                 return res.status(StatusCodes.OK).json({
                  success:true,
                  message:"Login successfully",
                  token:token
                 })
            }
        }

    } catch (error) {
        console.log(error)
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:"Failed to login",
            error:error.message
        })
    }
    
}

static getAllUsers = async(req,res)=>{
            try{
        const users=await User.find();
        if(!users.length){
            return res.status(404).json({success:false,message:"no users found"})
        }
        return res.status(200).json({success:true,message:"users found successfully",data:users})
    }
    catch(error){
        console.log(error)
        return res.status(500).json({success:false,message:"Fail to get users",error:error.message})
    }
    };

    static getOneUser = async(req,res)=>{
        try{
              const user=await User.findById(req.params.id);
              if(!user){
               return res.status(404).json({success:false,message:"user not found"})
              }
              return res.status(200).json({success:true,message:"user found succefully",data:user})
           }catch(error){
               console.log(error)
               return res.status(500).json({success:false,message:"Failed to get user",error:error.message})
           }
       }

       static getPatch = async(req,res)=>{
         try{
        const user= await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(!user){
            return res.status(404).json({success:false,message:"user not found"})
        }
        return res.status(200).json({success:true,message:"user update successfully",data:user})
    }catch(error){
        console.log(error)
        return res.status(500).json({success:false,message:"failed to update user",error:error.message})
    }
       
} 

static deleteUser= async (req,res) =>{
    try{
        const role =req.user.role
        if(role !== "admin"){
            return res.status(StatusCodes.UNAUTHORIZED).json({
                success: false,
                message: "you don't have access to delete user"
            })
        }
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user){
            return res.status(404).json({success: false,message: "user not found"})
        }
        return res.status(200).json({success:true,message:"user update successfully",data:user})
    } catch(error){
        console.log(error)
        return res.status(500).json({success: false,message:"Failed to delete user",error:error.message})
    }
}


}
export default Controller