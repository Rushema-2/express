import express from "express";
import CategoryExist from "../middleware/categoryExist.js";
import verifyAccessToken from "../middleware/verifyToken.js";
import categoryController from "../controller/categoryController.js";

const categoryRouter = express.Router();
categoryRouter.post("/create",verifyAccessToken("admin"),CategoryExist,categoryController.createCategory);
categoryRouter.get("/created",verifyAccessToken(["user", "admin"]), categoryController.getCategory);
categoryRouter.get("/get/:id",verifyAccessToken(["user", "admin"]),categoryController.getOneCategory);
categoryRouter.put("/update/:id",verifyAccessToken("admin"),categoryController.updateCategory);

export default categoryRouter;