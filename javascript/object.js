
// 1 Filter keys with string values only
// let obj  =  { a: 10, b: 'hello', c: true, d: 'world' }


// let result = {}
// for(let char in obj){
//     if(typeof obj[char] === 'string'){
//         result[char] = obj[char]
//     }
// }
// console.log(result)


//2 Find key with the smallest nume ric value 

// let obj =  { x: 50, y: 20, z: 30 }

// let keys = null;
// let value = Infinity

// for(let char in obj){
//     if(obj[char] < value){
//         value = obj[char]
//         keys = char
//     }
// }
// console.log(keys)

//Convert all keys to lowercase
// let obj =  { NAME: 'John', AGE: 25 }

// let result = {}
// for(let char in obj){
//     result[char.toLowerCase()] = obj[char] 
// }
// console.log(result)


//4 Sum all numeric values in an object

// let obj =  { a: 5, b: 10, c: 'hello', d: 3 }
// let sum = 0
// for(let char in obj){
//     if(typeof obj[char]  == 'number'){
//         sum += obj[char]
//     }
// }
// console.log(sum)


//5 Remove keys whose values are falsy (false, 0, '', null, undefined, NaN)
// let obj =  { a: 0, b: 1, c: false, d: 'test', e: '' }
// let result = {}
// for(let char in obj){
//     if(obj[char]){
//     result[char] = obj[char]        
//     }
// }
// console.log(result)


//6 Merge two objects, but do not overwrite existing keys
// let obj = obj1 =  { a: 1, b: 2 }, obj2 = { b: 3, c: 4 }

// let b = {...obj1,...obj2}
// console.log(b)

//7 Create a new object with values doubled for numeric properties

// let obj =  { a: 2, b: 'hi', c: 5 }

// let result = {}
// for(let char in obj){
//     if(typeof obj[char] == 'number'){
//         result[char] = obj[char] * 2 
//     }else{
//         result[char] = obj[char]
//     }
// }
// console.log(result)

//8 Check if a key exists in an object

// let obj  = { a: 1, b: 2 }, key = 'b'

// console.log(key in obj)



//9 Invert keys and values in an object (values become keys and keys become values)

// let obj =  { a: 'x', b: 'y', c: 'z' }

// let invert = {}
// for(let char in obj){
//     invert[obj[char]] = char
// }

// console.log(invert)


//10 Find the average of all numeric values in an object

// let obj = { a: 10, b: 20, c: 'hello', d: 30 }

// let count = 0;
// let sum = 0


// for(let char in obj){
//     if(typeof obj[char] == 'number'){
//         sum += obj[char]
//         count ++
//     }
// }
// let avg = count === 0 ? 0 : sum / count
// console.log(avg)

// 11 Convert all value to lowercase
// let obj =  { name: 'JOHN', AGE: "25" }
// let res = {};
// for(let char in obj){
//     if(typeof obj[char] == "string"){
//         res[char] = obj[char].toLowerCase() 
//     }
// }
// console.log(res)


//flatten the object

// let obj = {
//     group1: { a: 1, b: 2 },
//     group2: { c: 3, d: 4 }
// };
// function flatten(obj){
//     let freq = {}
//     for(let char in obj){
//         if(typeof obj[char] == "object" && !Array.isArray(obj[char]) && obj[char] !== null){
//             let inner = flatten(obj[char])
//             for(let char in inner){
//                 freq[char] = inner[char]
//             }
//             }else{
//                 freq[char] = obj[char]
//         }
//     }
//     return freq
// }
// console.log(flatten(obj))

// call apply bind 

// let obj = {
//     name : "anu",
//     age : 19,
//     greet : function (city , place){
//         console.log(`${this.name} and ${this.age} and ${city} and ${place}`)
//     }
// }
// let obj1  = {
//     name : "Sreeshma",
//     age : 25,
// }
// obj.greet.call(obj1, "tvm",'keral')
// obj.greet.apply(obj1,['tvm','kerala'])
// let res = obj.greet.bind(obj1,'tvm','kerala')
// res()


// proxy object
// let person = {
//      name : "anu",
//      age : 19
// }

// let helper = {
//     get(target , key){
// return target[key]
//     },
//     set(target,key,value){
//  target[key] = value
//     }
// }

// let obj = new Proxy(person,helper);
// console.log(obj.name)
// obj["place"] = "tvm"
// console.log(obj)

