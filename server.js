
const express=require('express');
const http=require('http');
const {Server}=require('socket.io');
const app=express();
const server=http.createServer(app);
const io=new Server(server);
app.use(express.static('public'));
let students=[];
io.on('connection',(socket)=>{
 socket.on('joinStudent',(name)=>{
   students.push({id:socket.id,name});
   io.emit('updateStudents',students);
 });
 socket.on('disconnect',()=>{
   students=students.filter(s=>s.id!==socket.id);
   io.emit('updateStudents',students);
 });
});
server.listen(process.env.PORT||3000);
