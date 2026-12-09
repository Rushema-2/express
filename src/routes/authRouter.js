import express from "express";
import Controller from "../controller/authController.js";
import userExist from "../middleware/existingUser.js";
import { userValidations,validateUser } from "../middleware/userValidetor.js";
import verifyAccessToken from "../middleware/verifyToken.js";


const router = express.Router()

    router.post("/signup",userExist,userValidations,validateUser,Controller.signup)
    router.post("/login",Controller.login)
    router.get("/users",verifyAccessToken(["user","admin"]), Controller.getAllUsers)
    router.get("/users/:id",Controller.getOneUser)
    router.patch("/users/:id",Controller.getPatch)
    router.delete("/users/:id",verifyAccessToken("admin"),Controller.deleteUser)
 

export default router;