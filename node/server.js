//create a server using http
// const http = require('http')
// let server = http.createServer((req,res)=>{
//  res.write('server created succesfully')
//  res.end()
// })
// server.listen(3000,() =>{
//     console.log('server is running')
// })

//
//create server using express

// const express = require('express')
// let app = express()
// app.get('/',(req,res)=>{
//     res.writeHead(200,{'Content-Type': 'text/plain'})
//     res.end('you are write bro....')
// })
// app.listen(3000,()=>{
//     console.log('server is running at the port')
// })


//routing in node.js

// const http = require("http")
// const server = http.createServer((req,res) =>{
//     if(req.url == '/' && req.method == 'GET'){
//         res.writeHead(200,{"Content-Type" : "Text/plain"})
//         res.end("wellcome to the home page")
//     }else if(req.url == '/about' && req.method == "GET"){
//         res.writeHead(200,{"Content-Type" : "Text/plain"})
//         res.end("welcome to about page")
//     }else{
//         res.writeHead(404,{"Content-Type" : "Text/plain"})
//         res.end("page not found")
//     }
// })
// server.listen(3000,() =>{
//     console.log('server is running in the localhost')
// })

//write the date and time in another file

// const express = require('express')
// const app = express()
// const fs = require("fs")
// app.get('/',(req,res) =>{
//     const dateandtime = new Date();
//     const dateonly = dateandtime.toLocaleDateString();
//     const timeonly = dateandtime.toLocaleTimeString();
//     const data = dateonly + "" + timeonly;
//     fs.writeFileSync("newdateandtime.txt" , data , (error)=>{
//         if(error){
//             console.error('there is an error occured',error);
//             return res.status(500).send("there is and error occured")

//         }
//         res.send('every things is correct')
//     })
// })
// app.listen(3000,() =>{
//     console.log('server is running')
// })

//piping stream in express 



