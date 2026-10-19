const PORT = 3000

import exepress from "express"

const app = exepress()

app. get("/user",(req,res)=>{return res.status(200).json({message:"Hello word"})})

app.listen(PORT,()=>{console.log(`server running on ${PORT}`)})