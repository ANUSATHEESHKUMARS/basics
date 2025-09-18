// let arr1 = [2 , 5, 7, 8, 9 , 1] , arr2 = [3 , 6 ,7 ,9 , 10]

// var funct = function(arr1, arr2){
// let seen1 = new Set(arr1)
// let seen2 = new Set(arr2)
// let result = []

// for(let i = 0 ; i < arr1.length ; i++){
//     if(!seen2.has(arr1[i])){
//         result.push(arr1[i])
//     }
// }
// for(let j = 0 ; j < arr2.length ; j++){
//     if(!seen1.has(arr2[j])){
//         result.push(arr2[j])
//     }
// }
// return result
// }
// console.log(funct(arr1,arr2))


//find the sum is equal to target then find the subarray 

// let arr = [1,2,3,7,5], target = 12

// function findthesub(arr , target){
//     for(let i = 0 ; i < arr.length ; i++){
//         let sum = 0;
//         for(let j = i ; j < arr.length ; j ++){
//             sum += arr[j]
//             if(sum == target){
//                 return arr.slice(i , j +1)
//             }
//             if(sum > target){
//                 break
//             }
//         }
        
//     }
//     return []
// }
// console.log(findthesub(arr, target))


// Problem: Count all subarrays whose sum is exactly K.
// Example:
// let arr = [1,1,1], k = 2 

// function counsub(arr , k){
//     let count = 0
//     for(let i = 0 ; i < arr.length ; i++){
//         let sum = 0;
//         for(let j = i ; j < arr.length ; j++){
//             sum += arr[j]
//             if(sum == k){
//                 count ++
//             }
//         }
//     }
//     return count
// }
// console.log(counsub(arr , k))


//find teh product of the k th 

// let arr  = [2,3,-2,4] 

//Problem: Find the contiguous subarray with the largest product
// function checksub(arr){
//     let largest =  arr[0]
//     for(let i = 0 ; i < arr.length ; i++){
//         let product = 1
//         for(let j = i ; j < arr.length ; j++){
//             product *= arr[j]
//              largest = Math.max(largest, product)
            
//         }
//     }
//     return largest
// }
// console.log(checksub(arr))


//Problem: Find the length of the longest subarray with sum 0.


// let arr =  [1,2,-3,3,1,-1];

// function check(arr){
//     for(let i = 0 ; i < arr.length ; i++){
//         let sum = 0;
//         for(let j = i ; j < arr.length ; j++){
//             sum += arr[j];
//             if(sum == 0){
//                 return arr.slice(i , j + 1)
//             }
            
//         }
//     }
//     return []
// }
// console.log(check(arr))


// 2. Longest substring without repeating characters


// let str = 'abcabcbb'
// function findthesub(str){
//     let longest = ''
// for(let i = 0 ; i < str.length ; i++){
//   let sub = '';
//   let seen = new Set()
//   for(let j = i ; j < str.length ; j++){
//       if(seen.has(str[j])){
//           break
//       }
//       seen.add(str[j])
//       sub +=str[j]
//   }
//   if(sub.length > longest.length){
//       longest = sub
//      }
//   }
//   return longest.length
// }
// console.log(findthesub(str))


