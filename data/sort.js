// function quicksort(arr){
//     if(arr.length <= 1){
//         return arr
//     }
//     let pivot = arr[arr.length -1]
//     let left = [];
//     let right = []
//     for(let i = 0 ; i < arr.length-1 ; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quicksort(left),pivot,...quicksort(right)]
// }
// let arr = [3,5,7,89,9,54]
// console.log(quicksort(arr))

// function selectionsort(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     let smallest = i;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] < arr[smallest]) {
//         smallest = j;
//       }
//       if (smallest !== i) {
//         let temp = arr[smallest];
//         arr[smallest] = arr[i];
//         arr[i] = temp;
//       }
//     }
//   }
//   return arr;
// }
// let arr = [4, 6, 7, 8, 45, 4];
// console.log(selectionsort(arr));         


// function mergesort(arr){
//     if(arr.length <= 1){
//         return arr
//     }
//     let mid = Math.floor(arr.length/2)
//     let left = arr.slice(0,mid)
//     let right = arr.slice(mid)
//     return merge(mergesort(left),mergesort(right))
// }
// function merge(left,right){
//     let sorted = []
//     while(left.length && right.length){
//         if(left[0] < right[0]){
//             sorted.push(left.shift())
//         }else{
//             sorted.push(right.shift())
//         }
//     }
//     return [...sorted,...left ,... right]
// }
// const arr = [4,6,7,8,99,9]
// console.log(mergesort(arr))


// function insertionsort(arr){
//     for(let i = 0 ; i< arr.length ; i++){
//         let insertion = arr[i]
//         let j = i - 1;

// while(j >= 0 && arr[j] > insertion){
//         arr[j + 1] = arr[j]
//         j = j - 1
//     }
//     arr[j + 1] = insertion
//     }
//     return arr
// }
// const arr = [4,5 ,5 , 3,77,8]
// console.log(insertionsort(arr))

