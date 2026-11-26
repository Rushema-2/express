
import express from "express"
import dotenv from "dotenv"
import { connectDb } from "./src/database/db.js"
import { StatusCodes } from "http-status-codes"
import router from "./src/routes/index.js"

dotenv.config();
const app = express();
app.use(express.json());


const port = process.env.PORT

app.use(express.json({limit: '500mb'}));
app.use(express.urlencoded({limit: '500mb', extended: true}))

 connectDb();

app.get("/", (req,res)=>{
    return res.status(200).json({message:"Welcome to the app"})
})

app.listen(port,()=>{console.log(`server running on ${port}`)})

app.use("/api/v1",router)

app.use((req,res)=>{
    res.status(StatusCodes.BAD_GATEWAY).json({
        success:false,
        message:"Router not found"
    })
})


