import { WebSocketServer } from "ws";
import {client} from "@repo/db/client"

const ws=new WebSocketServer({port:3002})

ws.on("connection",async(socket)=>{ 
    await client.user.create({
        data:{
            name:Math.random().toString(),
            password:Math.random().toString()
        }
    })
    socket.send("hii dear you are connected to ws-server")
})