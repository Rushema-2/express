
import { StatusCodes } from "http-status-codes";
import Category from "../models/categoryModel.js";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

class controller {

    static createCategory = async (req, res) => {
        try {
            const category = await Category.create(req.body);

            return res.status(StatusCodes.CREATED).json({
                success: true,
                message: "Category created successfully",
                data: category
            });
        } catch (error) {
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    };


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
                    const userInfo = {id: user._id,role: user.role};

                   const token = jwt.sign(userInfo, process.env.SCRET_KEY,{ expiresIn: "1d" });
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
    

    static getCategory = async (req, res) => {
        try {
            const categories = await Category.find();

            if (categories.length === 0) {
                return res.status(StatusCodes.NOT_FOUND).json({
                    success: false,
                    message: "No categories found"
                });
            }

            return res.status(StatusCodes.OK).json({
                success: true,
                message: "Categories found successfully",
                data: categories
            });
        } catch (error) {
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    };

    static getOneCategory = async (req, res) => {
        try {
            const category = await Category.findById(req.params.id);

            if (!category) {
                return res.status(StatusCodes.NOT_FOUND).json({
                    success: false,
                    message: "Category not found"
                });
            }

            return res.status(StatusCodes.OK).json({
                success: true,
                message: "Category found successfully",
                data: category
            });
        } catch (error) {
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    };

    static updateCategory = async (req, res) => {
        try {
            const category = await Category.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );

            if (!category) {
                return res.status(StatusCodes.NOT_FOUND).json({
                    success: false,
                    message: "Category not found"
                });
            }

            return res.status(StatusCodes.OK).json({
                success: true,
                message: "Category updated successfully",
                data: category
            });
        } catch (error) {
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    };
}

export default controller;
