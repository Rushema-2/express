import express from "express";
import authRouter from "./authRouter.js";
import categoryRouter from "./categoryRouter.js";
import uploadImage from "./uploadImageRouter.js"
import sendEMail from "./sendEmail.js"

const router = express.Router();

router.use("/auth", authRouter);
router.use("/category", categoryRouter);
router.use("/image",uploadImage)
router.use("/email", sendEMail)

export default router;