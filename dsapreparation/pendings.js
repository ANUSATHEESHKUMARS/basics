// function removeduplicates(arr , index = 0 , seen = new Set()){
//     if(index == arr.length){
//         return Array.from(seen)
//     }else{
//         seen.add(arr[index])
//         return removeduplicates(arr , index + 1 , seen)
//     }
// }
// let arr = [3 ,2 , 5, 2 ,6]
// console.log(removeduplicates(arr))

// let obj  = {a : 2 , b : 1 , c :5 }
// let temp = {};
// for(let char in obj){
//     if(typeof obj[char] == 'number' && obj[char] % 2 !== 0){
//         temp[char] = obj[char]
//     }
// }
// console.log(temp)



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