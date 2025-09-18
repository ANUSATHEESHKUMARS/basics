// middleware to block get only

// const express = require('express');
// const app = express();

// app.use((req,res,next) => {
//     if(req.method == "GET"){
//         res.send('get request blocked')
//     }else{
//         next()
//     }
// })
// app.get('/',(req ,res) => {
//  console.log('this is the get function')
// })
// app.listen(3000,()=>{
//     console.log('server is running')
// })


// give an example of path param and query param

// const express  = require('express')
// const app = express()
// app.get('/user/:number/:number2',(req,res) =>{
//     const number = req.params.number
//     const number2 = req.params.number2
//     res.send(`this is the sum ${Number(number) + Number(number2)}`)
// })
// app.get('/',(req,res) =>{
//     const num1 = req.query.num1
//     const num2 = req.query.num2
//     res.send(` the sum of the numbers is : ${Number(num1) + Number(num2)}`)
// })
// app.listen(3000 , () =>{
//     console.log('server is running succesfully')
// })  

// //router level middleware

// const express = require('express');
// const app = express()
// const router = express.Router()

// router.use((req , res , next)=>{
//     console.log(` req at : ${new Date().toISOString()}`)
//     next()
// })
// router.get('/user',(req,res)=>{
//     res.send('user details')
// })
// router.get('/profile',(req,res) =>res.send('user profile'))
// app.use('/api',router)
// app.listen(3000,()=>console.log('server running at the port : http://localhost:3000/api/user'))


// const express  = require('express');
// const app = express()
// const router = express.Router()
// router.get('/dashboard',(req,res , next)=>{
//     console.log('middleware only for dashboard');
//     next()
// },(req,res) =>{
//     res.send('dashboard page')
// })
// app.listen(3000,()=>{
//     console.log('server is running')
// })


// just create a middleware function

// function middleware(req,res,next){
//     console.log('middleware runing')
//     next()
// }


// application level middleware

// const express = require('express');
// const app = express();
// app.use((req ,res , next)=>{
//     console.log(`this is ${req.method} and this is ${req.url}`)
//     next()
// })
// app.get('/home',(req,res)=>res.send('wellcome to home page'))
// app.listen(3000 , ()=>console.log('server is running'))

// error handling middleware

// const express = require('express');
// const app = express()
// app.get('/',(req,res)=>{
//     res.send('home page')
// })
// app.get('/error',(req,res,next)=>{
//     let error = new Error('something went wrong')
//     next(error)
// })
// app.use((err,req,res,next)=>{
//     console.error(err.stack)
//     res.status(500).send('internal server error')
// })
// app.listen(3000,()=>console.log('server is running'))


// custom middleware

// const express = require('express');
// const app = express();

// function logger(req , res , next){
//     console.log(`Request url : ${req.ur}`)
// }     




// / const express = require('express');
// const app = express();
// app.use((req,res,next)=>{
// console.log(`the method is ${req.method} and the url : ${req.url}`);
// next()
// })
// app.get('/home',(req,res)=>res.send('wellcome to home page'))
// app.listen(3000,()=>console.log('server is running  at the port'))



// const express = require('express');
// const app = express()
// app.get('/',(req,res)=>{
//     res.send('home page')
// })
// app.get('/error',(req,res,next)=>{
//     let error = new Error('something went wrong')
//     next(error)
// })
// app.use((err,req,res,next)=>{
//     console.error(err.stack)
//     res.status(500).send('internal server error')
// })
// app.listen(3000,()=>console.log('server is running'))

// const express = require('express');
// const app = express()
// app.get('/',(req ,res)=>res.send('wellcome to home page'))
// app.get('/error',(req , res , next)=>{
//     let err = new Error('something went wrong')
//     next(err)
// })
// app.use((err , req , res , next)=>{
//     console.error(err.stack)
//     res.status(500).send('internal server error')
// })
// app.listen(3000 , ()=>console.log('server is running'))




// const express = require('express');
// const app = express();
// const userRoute = express.Router();

// userRoute.use((req ,res , next)=>{
//     console.log('router is runnning')
//     next()
// })
// userRoute.get('/profile',(req ,res)=>{
//     res.send('user profile')
// })
// app.use('/user',userRoute)
// app.listen(3000 , ()=>{
//     console.log('server is running')
// })