//create a server using http 

// const http = require('http')
// const server = http.createServer((req,res)=>{
//     res.write('hello world')
//     res.end()
// })
// server.listen(3000,()=>{
//     console.log('server is running succesfull at :http://localhost:3000')
// })

//Routing in node.js

// const http = require('http')
// const server = http.createServer((req,res)=>{
//     if(req.url === '/' && req.method === 'GET'){
//         res.writeHead(200,{"Content-Type" : "text/plain"})
//         res.end('wellcome to home page !')
//     }else if(req.url === '/about' && req.method === "GET"){
//         res.writeHead(200,{'Content-Type' : "text/plain"})
//         res.end('wellcome to about page !')
//     }else{
//         res.writeHead(404,{'Content-Type':'text/plain'})
//         res.end('404 page not found')
//     }
// })
// server.listen(3000,()=>{
//     console.log('server running at port : http://localhost:3000')
// })

//write file using fs module
// const fs = require('fs')
// fs.writeFile('output.txt' , 'hello world' , (err) =>{
//     if(err) throw err
//     console.log('file created succes fully')
// })
// console.log('write opertation inited')

//read file using fs module
// const fs = require('fs')
// fs.readFile('output.txt','utf8',(err,data)=>{
//     if(err){
//         console.error('error reading file',err)
//     }else{
//         console.log('file content',data)
//     }
// })

//appen file using fs module
// const fs = require('fs')
// fs.appendFile('output.txt','hello world',(err)=>{
//     if(err) throw err;
//     console.log('data appened succesfully')
// })

//write a date and file in express

