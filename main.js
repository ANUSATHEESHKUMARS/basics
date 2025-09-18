//creating a worker thered
// const {Worker} = require('worker_threads')

// const worker = new Worker('./worker.js')

// worker.on('message' , (result) =>{
//     console.log('this is the output :' , result)
// })

// worker.on('error' , (err) =>{
//     console.log('error' , err)
// })
// worker.on('exit' ,(code) =>{
//     console.log('code is exit : ' , code)
// })


// const {Worker} = require('worker_threads')
// const worker  = new Worker('./worker.js')

// worker.on('message',(msg)=>{
//     console.log('this is the output' , msg)
// })
// worker.on('error' , (error)=>{
//     console.log('cant ', error)
// })
// worker.on('exit' , (code) =>{
//     console.log('code is exit' , code)
// })



//fork using to create child process

// const {fork} = require('child_process')
// const child = fork('child.js')

// child.on('message' , (msg) =>{
//     console.log('child says' , msg)
// });

// child.send({task : "calcualted sum"})

// const {fork} = require('child_process')
// const child = fork('child.js')

// process.on('message',(msg)=>{
//     console.log('child says' , msg)
// })

// child.send({task : "calculate sum"})


// const {fork} = require('child_process')
// const child = fork('child.js')

// child.on('message' ,(msg)=>{
//     console.log('child says' , msg)
// })
// child.send({task : 'calculate sum'})