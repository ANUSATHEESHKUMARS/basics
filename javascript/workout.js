// class Node{
//     constructor(){
//         this.children = {};
//         this.endNode = false
//     }
// }
// class TrieNode{
//     constructor(){
//         this.root = new Node()
//     }
//     insert(word){
//         let node = this.root;
//         for(let char of word){
//             if(!node.children[char]){
//                 node.children[char] = new Node()
//             }
//             node = node.children[char]
//         }
//         node.endNode = true
//     }
//     search(word){
//         let node = this.root;
//         for(let char of word){
//             if(!node.children[char]){
//                 return false
//             }
//             node = node.children[char]
//         }
//         return node.endNode 
//     }
//     startswith(prefix){
//         let node = this.root;
//         for(let char of prefix){
//             if(!node.children[char]){
//                 console.log('not starting');
//                 return;
//             }
//             node = node.children[char]
//         }
//         console.log('yes')
//     }
//     autocompletion(prefix){
//         let node = this.root
//         let result = [];
//         for(let char of prefix){
//             if(!node.children[char]){
//                 console.log('no autocompletion')
//                 return;
//             }
//             node = node.children[char]
//         }
//         this.collectword(prefix,node,result)
//         console.log(result)
//     }
//     collectword(prefix , node  , result = []){
//         if(node.endNode == true){
//             result.push(prefix);
//         }
//         for(let char in node.children){
//             this.collectword(prefix + char , node.children[char] , result)
//         }
//         return result
//     }
//     countwords(node = this.root){
//         let count = 0;
//         if(node.endNode == true){
//             count ++
//         }
//         for(let char in node.children){
//             count += this.countwords(node.children[char])
//         }
//         return count
//     }
//     print(node = this.root , word = ""){
//         if(node.endNode == true){
//             console.log(word)
//         }
//         for(let char in node.children){
//             this.print(node.children[char] , word + char)
//         }
//     }
// }


// const t = new TrieNode();
// t.insert('hello');
// t.insert('hell');
// t.insert('he');
// t.autocompletion('h')
// console.log(t.countwords())
// t.print()


// let obj  = {
//     name : "anu",
//     age : 12,
//     place : {
//         city : "tvm"
//     }
// }
// let b = {...obj}
// b.place.city = "nandu"
// console.log(b)
// console.log(obj)



// let obj  = {
//     name : "anu",
//     age : 12,
//     place : {
//         city : "tvm"
//     }
// }
// let b = JSON.parse(JSON.stringify(obj))
// b.place.city = "ekm";
// console.log(b);
// console.log(obj)

// let arr = [3, 66 , 7, 8];
// let b = arr;
// b[0] = 4
// console.log(b);
// console.log(arr)

// let a = 10;
// let b = a;
// a = 4;
// console.log(a);
// console.log(b)


// const p1 = Promise.reject(3)
// const p2 = Promise.reject(3)
// const p3 = Promise.reject(3)
// Promise.any([p1,p2,p3])
// .then((msg)=>console.log(msg))
// .catch((err)=>console.log(err))

// const promise1 = new Promise((res,rej)=>{
//     if(false){
//         res('succes')
//     }else{
//         rej('reject')
//     }
// })

// const promise2 = new Promise((res,rej)=>{
//     if(false){
//         res('succes')
//     }else{
//         rej('reject')
//     }
// })

// const promise3 = new Promise((res,rej)=>{
//     if(false){
//         res('succes')
//     }else{
//         rej('reject')
//     }
// })

// Promise.race([promise1,promise2,promise3])
// .then((msg)=>console.log(msg))
// .catch((err)=>console.log(err))

// function callback(name , callback){
//     console.log('hi'+ " " + name)
//     callback()
// }
// function call(){
//     console.log('hi')
// }

// callback('hari',call)


// function outer(){
//     let a = 4
//     function inner(){
//         return a++
//     }
//     return inner
// }
// let num = outer();
// console.log(num())
// console.log(num())
// console.log(num())


// function curring(a){
//     return function (b){
//         return function(c){
//             return function (d){
//                 return function (e){
//                   return a + b + c + d + e
//                 }
//             }
//         }
//     }
// }
// console.log(curring(10)(1)(4)(8)(7))


// function multiply(a){
//     return function(b){
//         return a * b
//     }
// }
// const double = multiply(2);
// console.log(double(5))
// console.log(double(10))


// let curring = a => b => c => a+ b + c
// console.log(curring(4)(4)(5))

// function factory(name , age){
// return {
//          name , 
//     age,
//     greet(){
//         console.log(`this is my name : ${this.name} and this is my age : ${this.age}`)
//     }
// }
// }
// const person = factory('hari',33);
// const person1 = factory('hai',33);
// person1.greet()

// function p(name ,age){
//     this.name = name;
//     this.age = age;
// }
// p.prototype.greet = function(){
//     console.log(`this is my name ${this.name} and this is my age ${this.age}`)
// }


// const person = new p('hari',3);
// person.greet()




// function task1 (callback){
//     return new Promise.resolve((res)=>{
        
//     setTimeout(()=>{
//         console.log('take 1 sec')
//         callback('result from task one')
//     },1000)
// }
//     })

// function task2(input , callback){
//     return new Promise.resolve((res)=>{
        
//     setTimeout(()=>{
//         console.log('take 2 sec')
//         callback('result from task two',input)
//     },1000)
// }
//     })
// function task3(input , callback){
// return new Promise.resolve((res)=>{
    
// })
// // task1(function(result1) {
// //     task2(result1, function(result2) {
// //         task3(result2, function(result3) {
// //             console.log('Final result:', result3);
// //         });
// //     });
// // });



// task1()
// .then(result1 =>task2(result1))
// .then(result2 =>task3(result2))
// .then(result3 =>console.log(result3))
// .catch(error =>console.error(error))




// function task1() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('Task 1 done (1 sec)');
//             resolve('Result from Task 1');
//         }, 1000);
//     });
// }

// function task2(input) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('Task 2 done (1 sec), got:', input);
//             resolve('Result from Task 2');
//         }, 1000);
//     });
// }

// function task3(input) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log('Task 3 done (1 sec), got:', input);
//             resolve('Result from Task 3');
//         }, 1000);
//     });
// }

// // Promise Chaining
// task1()
//     .then(result1 => task2(result1))
//     .then(result2 => task3(result2))
//     .then(result3 => console.log('Final result:', result3))
//     .catch(error => console.error(error));

// const express = require('express')
// const app = express()
// app.get('/user/:id' , (req,res)=>{
//     let userid = req.params.id
  
//     res.send(`the is the id : ${userid}`)

// })

// app.get('/',(req,res)=>{
//     let num = req.query.num
//     let num1 = req.query.num1
//     res.send(`the sum is ${Number(num) + Number(num1)}`)
// })
// app.listen(3000 , () =>{
//     console.log('servere is running')
// })  


