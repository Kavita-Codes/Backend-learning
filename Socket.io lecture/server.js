import app from './src/app.js';
import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer(app);
const io = new Server(httpServer, { /* options */ });

io.on("connection", (socket) => {
  console.log("new connection created")
  
  socket.on("message", (msge)=>{
    console.log("message fired from client");
    console.log(msge);
  })

});

httpServer.listen(3000 ,()=>{
    console.log("Server is running on port 3000");
});

