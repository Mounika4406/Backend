const http = require("http")
const server=http.createServer((req,res)=>{
    console.log(req.method)
    if(req.url==="/users"){
        res.writeHead(200,{"content-type":"application/JSON"});
        res.end(JSON.stringify({name:"moniiiiii"}))
    }else{
    res.writeHead(200,{"content-type":"text/plain"});
    res.end("hello mounikaa")
    }
});

server.listen(4001,()=>{
    console.log(`server running at port ${4001}`)
});
// const express = require("express")
// const app=express();
// app.get('/users',(rea,res)=>{
//     res.send("hellooo");
// })
// app.get('/get-users',(req,res)=>{
//     res.send("moniiiii");
// })
// app.listen(7009,()=>{
//     console.log("serevr running port at 7009")
// });