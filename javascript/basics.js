// let arr = [3, 4, 5, 687, 8]
// let left = 0;
// let right = arr.length-1
// while(left < right){
// [arr[left],arr[right]] = [arr[right],arr[left]]
//     left ++;
//     right--
// }
// console.log(arr)

// let arr1 = [2 ,4 ,6 ,8 ,9 ];
// let res = []
// for(let i = arr1.length-1 ; i >= 0 ; i--){
//     res.push(arr1[i])
// }
// console.log(res)

// let str = "hello world"
// let a = str.split(' ').map(n =>n.split('').reverse().join('')).join(' ')
// console.log(a)

// let str1 = "hello world"
// let result = ""
// for(let i = str1.length-1 ; i >= 0 ; i--){
//     result += str1[i]
// }
// console.log(result)

// let array = []
// array[10] = 3;
// array[3] = 1
// console.log(array.length)
// console.log(array)

//string methodes 

// let string = "hello world";

// console.log(string.length -1)
// console.log(string[string.length-1])
// console.log(string.indexOf("h"))
// console.log(string.lastIndexOf('o'))
// console.log(string.slice(1,-1))
// console.log(string.substring(1,4))
// console.log(string.trim())
// console.log(string.split(' '))
// console.log(string.includes('o'));
// console.log(string.charCodeAt(string.length-1))
// console.log(string.toUpperCase())


// //array methodes 

// const arr = [2 ,5 , 7, 8, 9,10,2]

// const filter = arr.filter(n =>n% 2 == 0)
// console.log(filter)

// console.log( '-----------------')
// const map = arr.map(n =>n * 2)
// console.log(map)

// console.log('-------------------')
// const reduce = arr.reduce((acc,ret) =>acc + ret,0)
// console.log(reduce)

// console.log('--------------------')
// const find = arr.find(n =>n%2 == 0)
// console.log(find)

// console.log('---------------------')
// const every = arr.every(n =>n% 2==0)
// console.log(every)

// console.log('----------------------')
// const some = arr.some(n => n % 2 == 0)
// console.log(some)

// console.log('------------------------')
// arr.forEach(n =>console.log(n))



// //use foreach to find the frequency of the array
// console.log('------------------')
// let array = [2, 2, 5, 67, 9, 9, 10, 10];
// let freq = {}
// array.forEach(n =>{
//     freq[n] = (freq[n] || 0) + 1
// })
// let res = array.filter(n =>n % 2 ==0)

// console.log(res)

// find duplicates in a array

// let arr = [2 , 4, 6, 7, 8, 89,7 , 8, 99]
// let result = []
// for(let i = 0 ; i < arr.length ; i++){
//     for(let j = i + 1 ; j < arr.length ; j ++){
//          if(arr[i] == arr[j]){
//             result.push(arr[i])
//          }
//     }
// }
// console.log(result)

// console.log('------------------------')

// // remove duplicated in an array

// let array = [2 , 4, 6, 7, 8, 89,7 , 8, 99]
// let res = []
// for(let i = 0 ; i < array.length ; i++){
//     if(!res.includes(array[i])){
//         res.push(array[i])
//     }
// }
// console.log(res)

// console.log('------------------')

//remove duplicates inplace
// let array = [2 , 4, 6, 7, 8, 89,7 , 8, 99]

// for(let i = 0 ; i < array.length ; i++){
//     for(let j = i + 1 ; j < array.length ; j++){
//         if(array[i] == array[j]){
//             array.splice(j,1)
//             j--
//         }
//     }
// }
// console.log(array)

// let array = [2 , 4, 6, 7, 8, 89,7 , 8, 99]

// for(let i = 0 ; i < array.length ; i++){
//     for(let j = i + 1 ; j < array.length ; j++){
//         if(array[i] == array[j]){
//             for(let k = j ; k < array.length -1 ; k ++){
//                 k[i] = k[i+1]
//             }
//             array.length--
//             j--
//         }
//     }
// }
// console.log(array)

// let arr = [2, 4, 6, 7, 8, 89, 7, 8, 99];
// let freq = [];

// for (let i = 0; i < arr.length; i++) {
//     let count = 0;
//     let res 
//     for (let j = 0; j < arr.length; j++) {
//         if (arr[i] === arr[j]) {
//             res = arr[i]
//             count++;
//         }
//     }
//     console.log(res , count)
  
// }


// const varible = function(arr){
//     let count = 0;
//     for(let char of words){
//         if(char.startsWith(pref)){
//             count ++
//         }
//     }
//     return count
// }
// let words = ["attention" , "attened" , "hello" , "att"] , pref = "at"
// console.log(varible())


// let data = { users: ["Neo", "Navya", "Sam"] }


// for(let num of data.users){
//     console.log(num)
// }
// data.users.push('Arun')
// console.log(data.users)

// let user = { name: "Neo", hobbies: ["coding", "reading", "gaming"] }
// let count = 0
// for(let  num of user.hobbies){
//     count++
// }
// console.log(count)

// user.hobbies.push('music')
// console.log(user.hobbies)

// let classroom = { students: [{name: "Neo"}, {name: "Navya"}, {name: "Arun"}] }


// for(let char of classroom.students){
//     let res  = Object.values(char)
//     console.log(res)
// }

// let marks = {
//   subject: "Math",
//   scores: [ {name:"Neo", score:90}, {name:"Navya", score:95}, {name:"Sam", score:85} ]
// }
// let max = 0
// for(let char of marks.scores){
//  max = Math.max(max , char.score)
// }
// console.log(max)



// let users = {
//   people: [
//     {name: "Neo", age: 22},
//     {name: "Navya", age: 19},
//     {name: "Sam", age: 25}
//   ]
// }
//  let grand = []
// for(let char of users.people){
//      if(char.age > 20){
//          grand.push(char.name)
//      }
// }
// console.log(grand)

// let company = {
//   employees: [
//     {name:"Neo", address:{city:"NY", zip:10001}},
//     {name:"Navya", address:{city:"LA", zip:90001}}
//   ]
// }

// for(let char of company.employees){
//     console.log(char.address.city)
// }

// let team = {
//   members: [
//     {name:"Neo", skills:["JS","Python"]},
//     {name:"Navya", skills:["Java","C++"]},
//     {name:"Arun", skills:["Go","Rust"]}
//   ]
// }
// // Output: ["JS","Python","Java","C++","Go","Rust"]
// let can = []
// for(let char of team.members){
//     can.push(...char.skills)
// }
// console.log(can)

// let office = {
//   employees: [
//     {name:"Neo", projects:["App","Game"]},
//     {name:"Navya", projects:["API","System","DB"]},
//     {name:"Sam", projects:["UI"]}
//   ]
// }
// let max = 0
// for(let char of office.employees){

// max = Math.max(max , char.projects.length)
// }
// console.log(max)

// let data = {
//   user: {
//     name:"Neo",
//     hobbies:["coding","gaming"],
//     education:{
//       degree:"CS",
//       subjects:["Math","DSA","OS"]
//     }
//   }
// }
// /* Expected flattened output:
// {
//   "user.name":"Neo",
//   "user.hobbies":[ "coding","gaming" ],
//   "user.education.degree":"CS",
//   "user.education.subjects":["Math","DSA","OS"]
// }
// */


    