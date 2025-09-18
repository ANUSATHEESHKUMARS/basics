//flatten array using recursion
// function flattenarrysum(arr){
//     let sum = 0;
//     for(let char of arr){
//         if(Array.isArray(char)){
//             sum += flattenarrysum(char)
//         }else{
//             sum += char
//         }
//     }
//     return sum
// }
// let arr = [[3,2,5] , [4 ,2 ,7], [9]]
// console.log(flattenarrysum(arr))

// let obj = { a: 1, b: { c: 2, d: { e: 3 } }, f: 4 }

// function flatten(obj){
//     let sum = 0
//     for(let char in obj){
//         let value = obj[char]
//         if(typeof value == 'number'){
//             sum += value
//         }else if(typeof value == 'object' && !Array.isArray(value) & value !== null){
//             sum += flatten(value)
//         }
//     }
//     return sum
// }
// console.log(flatten(obj))

// let arr = [1, [2, [3, [4]]]]
// function maxDepth(arr){
//     let depth = 1;
//     for(let char of arr){
//         if(Array.isArray(char)){
//             let innerDepth = 1 + maxDepth(char)
//             depth = Math.max(depth , innerDepth)
//         }
//     }
//     return depth
// }
// console.log(maxDepth(arr))


// let arr = [1, [2, [3, 4, [6]]], 5]

// function findsum(arr){
//     let sum = 0;
//     for(let char of arr){
//         if(Array.isArray(char)){
//             sum += findsum(char)
//         }else if(char % 2 == 0){
//             sum += char
//         }
//     }
//     return sum
// }
// console.log(findsum(arr))


// let arr  = [[1,2,3,4,5,6,7] , [8,10 , 3, 3,5,3,67] , [3 , 5, 3, 5 ,8,3]]
// let row = arr.length;
//     let sum = 0
// for(let i = 0 ; i < row ; i++){
//     let items = arr[i].length
//     console.log(items)
//     for(let n = 0 ; n < items ; n++){
//         sum += arr[i][n]
//     }
// }
// console.log(sum)


// let obj = { a: 1, b: { c: "hi", d: { e: 7 } }, f: true }

// function findnum(obj){
//     let temp = {};
//     for(let char in obj){
//         let value = obj[char]
//         if(typeof value === 'number'){
//             temp[char] = char
//         }else if(typeof value == 'object' && !Array.isArray(value) && value !== null){
//             let nested = findnum(value);
//             if(Object.keys(nested).length > 0){
//                 temp[char] = nested; 
//             }
//         }
//     }
//     return temp
// }
// console.log(findnum(obj))

// let arr = [1, [2, [3, 4], 5], 6]

// function array(arr){
//     let sum = 0
//     for(let char of arr){
//         if(Array.isArray(char)){
//             sum += array(char)
//         }else{
//             sum += char
//         }
//     }
//     return sum
// }
// console.log(array(arr))

// let arr = [1, [2, [3, 4, [5]]], 6]

// function rec(arr){
//     let sum = 0
//     for(let char of arr){
//         if(Array.isArray(char)){
//             sum += rec(char)
//         }else if(typeof char == 'number' && char % 2){
//             sum += char
//         }
//     }
//     return sum
// }
// console.log(rec(arr))

// let arr = [1, [2, [3, [4]]]]

// function maxDept(arr){
//     let max = 1;
//     for(let char of arr){
//         if(Array.isArray(char)){
//             let innerArray = 1 + maxDept(char);
//             max = Math.max(max , innerArray)
//         }
//     }
//     return max
// }
// console.log(maxDept(arr))

// let arr = [1, [2, [3, 4], 5]]
// function sum(arr){
//     let res  = []
//     for(let char of arr){
//         if(Array.isArray(char)){
//             res.push(...sum(char))
//         }else{
//             res.push(char)
//         }
//     }
//     return res
// }
// console.log(sum(arr))


// let arr = [1, [2, [3, 4], 5], 6]

// function array(arr){
//     let count = 0;
//     for(let char of arr){
//         if(Array.isArray(char)){
//             count += array(char)
//         }else{
//             count ++
//         }
//     }
//     return count
// }

// console.log(array(arr))

// let obj = { a: 1, b: { c: "hi", d: { e: "hello" } }, f: 10 }

// function check(obj){
//         let res = []
//     for(let char in obj){
//      let value = obj[char]
//      if(typeof value == 'string'){
//          res.push(value)
//      }else if(typeof value == 'object' && value !== null && !Array.isArray(value)){
//          res.push(...check(value))
//      }
//     }
//     return res
// }
// console.log(check(obj))

// let obj = { a: 1, b: { c: 2, d: { e: 3 } }, f: true }

// function check(obj){
//     let res = {}
//     for(let char in obj){

//     let value  = obj[char]
//     if(typeof value == 'number'){
//             res[char] = obj[char]
//         }else if(typeof value == 'object' && value !== null && !Array.isArray(value)){
//           Object.assign(res , check(value))
            
//         }
//     }
//     return res
// }

// console.log(check(obj))

// let obj = { a: 1, b: { c: 2, d: { e: 3, f: 4 } }, g: 5 }
// function check(obj){
//     let count = 0;
//     let res = {};
//     for(let char in obj){
//         count ++
//     let value = obj[char]
//         if(typeof value == 'object' && !Array.isArray(value) && value !== null){
//             count += check(value)
//         }
//     }
//     return count 
// }
// console.log(check(obj))

// let obj = { a: 2, b: { c: 3, d: { e: 4 } }, f: 5 }

// function double(obj){
//     let res = {};
//     for(let char in obj){
//         let value = obj[char]
//         if(typeof value === 'number'){
//             res[char] = value * 2
//         }else if(typeof value == 'object' && value !== null && !Array.isArray(value)){
//             res[char] = double(value)
//         }
    
//     }
//     return res
// } 
// console.log(double(obj))

// let obj = { a: 10, b: { c: 22, d: { e: 35 } }, f: 5 }
// function check(obj){
//     let max = 0;
//     for(let char in obj){
//         let value = obj[char]
//         if(typeof value == 'number' && value > max){
//             max = value
//         }else if(typeof value == 'object' && value !== null && !Array.isArray(value)){
//             max = Math.max(max , check(value))
//         }
//     }
//     return max
// }
// console.log(check(obj))



// let matrix = [
//   [3, 7, 8],
//   [9, 11, 13],
//   [15,16,17]
// ];

// function check(matrix){
//     let lucky  = []
//     for(let i = 0 ; i < matrix.length ; i++){
//         let rows = matrix[i]
//         let minNumber  = Math.min(...rows)
//         let minIndex = rows.indexOf(minNumber)
//         let luckynum = true
//         for(let j = 0 ; j < matrix.length ; j++){
//             if(matrix[j][minIndex] > minNumber){
//                 luckynum = false
//                 break
//             }
//         }
//         if(luckynum){
//             lucky.push(minNumber)
//         }
//     }
//     return lucky
// }
// console.log(check(matrix))

//flatten array using recursion



// let str = 'hello'
// function reversestring(str){
//     if(str.length <= 1){
//         return str
//     }
//     return reversestring(str.slice(1)) + str[0]
// }
// console.log(reversestring(str))

// let str = 'swiss';
// function check(str){
//     if(str.length <= 1){
//         return true
//     }
//     if(str[0] !== str[str.length -1]){
//         return false
//     }
//     return check(str.slice(1 , -1))
// }
// console.log(check(str))

//reverse string each word using recursion

// function reversestring(str){
//     if(str.length <= 1){
//         return str
//     }
//     return reversestring(str.slice(1)) + str[0]
// }
// let str = 'hello world'
// // console.log(reversestring(str))

// function reverse(str){
//     let words = str.split(' ')
//     for(let i = 0 ; i < words.length ; i++){
//         words[i] = reversestring(words[i])
//     }
//     return words.join(' ')
// }
// console.log(reverse('hello world'))

// 1 List all student names from classes

// let school = {
//   classes: [
//     { className: "A", students: [{name:"Neo"}, {name:"Navya"}] },
//     { className: "B", students: [{name:"Sam"}, {name:"Arun"}] }
//   ]
// }

// for(let char of school.classes){
// for(let num of char.students){
//  let n = Object.values(num.name)
//  console.log(n)
//   }
// }

//2 Find students older than 20

// let students = {
//   batch: [
//     {name:"Neo", age:22},
//     {name:"Navya", age:19},
//     {name:"Sam", age:25}
//   ]
// }
// let res = []
// for(let char of students.batch){
//     if(char.age > 20){
//         res.push(char.name)
//     }
// }
// console.log(res)


//3 Flatten all hobbies of users

// let users = {
//   people: [
//     {name:"Neo", hobbies:["coding","gaming"]},
//     {name:"Navya", hobbies:["reading","music"]}
//   ]
// }
// // Output: ["coding","gaming","reading","music"]

// let res = []
// for(let char of users.people){
//     res.push(...char.hobbies)
// }
// console.log(res)


//4 Find employee living in a specific city

// let company = {
//   employees: [
//     {name:"Neo", address:{city:"NY", zip:10001}},
//     {name:"Navya", address:{city:"LA", zip:90001}}
//   ]
// }
// // Find employee in "LA" → "Navya"

// let res = []
// for(let char of company.employees){
//  if(char.address.city == 'LA'){
//      res.push(char.name)
//  }
// }
// console.log(res)

// let office = {
//   employees: [
//     {name:"Neo", projects:["App","Game"]},
//     {name:"Navya", projects:["API","System","DB"]},
//     {name:"Sam", projects:["UI"]}
//   ]
// }
// // Output: 6
// let count = 0
// for(let char of office.employees){
  
//   count += char.projects.length
// }
// console.log(count)

//get names of employes who know js
// let team = {
//   members: [
//     {name:"Neo", skills:["JS","Python"]},
//     {name:"Navya", skills:["Java","C++"]},
//     {name:"Arun", skills:["JS","Go"]}
//   ]
// }
// let res = []
// for(let char of team.members){
//   for(let num of char.skills){
//       if(num == 'JS'){
//           res.push(char.name)
//       }
//   }
// }
// console.log(res)
// // Output: ["Neo", "Arun"]



// let student = {
//   name:"Neo",
//   education: [
//     {degree:"CS", subjects:["Math","DSA"]},
//     {degree:"AI", subjects:["ML","DL"]}
//   ]
// }
// // Output: ["Math","DSA","ML","DL"]
// let res = []
// for(let char of student.education){
// res.push(...char.subjects)
    
// }
// console.log(res)

//get the oldest student in the batch
// let batch = {
//   students: [
//     {name:"Neo", age:22},
//     {name:"Navya", age:19},
//     {name:"Sam", age:25}
//   ]
// }
// let max = batch.students[0]

// for(let char of batch.students){
// if(char.age > max.age){
//     max = char
    
//   }
// }
// console.log(max.name)
// Output: "Sam"

// let users = {
//   people: [
//     {name:"Neo", hobbies:["coding","gaming"], address:{city:"NY", zip:10001}},
//     {name:"Navya", hobbies:["reading","music"], address:{city:"LA", zip:90001}},
//     {name:"Sam", hobbies:["sports","coding"], address:{city:"SF", zip:94101}}
//   ]
// }
// Tasks:
// a) Get all hobbies in one array
// b) Find all users living in "LA"
// c) Count how many users have "coding" as hobby
// let count = 0
// for(let char of users.people){
//   for(let num of char.hobbies){
//       if(num === 'coding'){
//           count ++
//       }
//   }
// }
// console.log(count)



// let education = {
//   students: [
//     {name:"Neo", degrees:[{degree:"CS", subjects:["Math","DSA"]}]},
//     {name:"Navya", degrees:[{degree:"AI", subjects:["ML","DL"]},{degree:"CS", subjects:["OS","DB"]}]}
//   ]
// }
// Tasks:
// a) Flatten all subjects into one array
// b) Find students who have "DSA" as subject
// let obj = { a: 1, b: { c: 2, d: { e: 3 } }, f: 4 }

// function check(obj){
//     let sum = 0
//     for(let char in obj){
//         let value = obj[char]
//         if(typeof value == 'object' && value !== null && !Array.isArray(value)){
//             sum += check(value)
//         }else if(typeof value == 'number'){
//             sum += value
//         }
//     }
//     return sum
// }
// console.log(check(obj))


// let arr = [[1 , 2, 3] , [4 , 5 , 6] , [4 , 6 , 3]]

// for(let i = 0 ; i < arr.length-1 ; i++){
//     let last = arr[i][arr.length - 1];
//     arr[i + 1].unshift(last)
// }
// console.log(arr)


//print colm vise


// let arr = [[1,2,3],[4,5,6],[7,8,9]]
// let n = [];
// for(let col = 0 ; col < arr[0].length ; col++){
//     let res = []
//     for(let row = 0 ; row < arr.length ; row++){
//         res.push(arr[row][col])
//     }
//     n.push(res)
// }
// console.log(n)