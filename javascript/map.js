
// let arr = ["apple", "banana", "apple", "orange"]

// function check(arr){
//     let map = new Map();
//   for(let char of arr){
//       map.set(char,(map.get(char) || 0) + 1)
//   } 
//   return Object.fromEntries(map)
// }
// console.log(check(arr))

// let str = "swiss"
// function check(str){
//     let map = new Map()
//     for(let char of str){
//         map.set(char,(map.get(char) || 0) + 1)
//     }
//     for(let char of str){
//         if(map.get(char) == 1){
//             return char
//         }
//     }
//     return null
// }
// console.log(check(str))

// let nums =  [2, 7, 11, 15]
// let target = 9
// function check(nums){
//     let map = new Map()
//     for(let i = 0 ; i < nums.length; i++){
//         let complement  = target - nums[i];
//         if(map.has(complement)){
//             return [map.get(complement),i]
//         }
//         map.set(nums[i],i)
//     }
//     return []
// }
// console.log(check(nums))

// let arr1 = [1, 2, 2, 3]
// let arr2 = [2, 2, 3, 4]

// let set1 = new Set(arr1);
// let set2 = new Set(arr2);
// let result= [];

// for(let char of set1){
//     if(set2.has(char)){
//         result.push(char)
//     }
// }
// console.log(result)


//find duplicates and their counts
// let num = [1, 1, 2, 2, 2, 3];
// function finduplicates(num){
//     let map = new Map();
    
//     for(let n of num){
//         map.set(n , (map.get(n) || 0) + 1);
//     }
//     let result = {};
//     for(let [key , value] of map){
//         if(value > 1){
//             result[key] = value
            
//         }
//     }
//     return result
// }
// console.log(finduplicates(num))






