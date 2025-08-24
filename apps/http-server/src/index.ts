import express from "express"
import {client} from "@repo/db/client"

const app=express();
app.use(express.json())



app.listen(3001)

app.post("/",(req,res)=>{
    res.json({message:"you are on http-server at `/` path",status:200})
})

app.post("/signup",async(req,res)=>{
    const {name,password}=req.body
    try {
        const data=await client.user.create({
            data:{
                name,
                password
            }
        })
        console.log("user created",data)
        res.json({message:"signup successfully",id:data.id})
    } catch (error) {
        console.log(error)
    }

    
})