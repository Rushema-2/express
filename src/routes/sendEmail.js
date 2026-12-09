import express from "express";
import sendEmail from "../utles/sendEmail.js"


const router = express.Router();
router.post("/email", sendEmail);

export default router;