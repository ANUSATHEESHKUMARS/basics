// function check(str,k){
//     k = k % str.length
//     return str.slice(-k) + str.slice(0,-k)
// }
// let str = "abcdef"
// console.log(check(str,2))


// function checkpalendrome(str){
//     for(let i = 0; i < str.length ; i++){
// if(str[i] !== str[str.length-1-i]){
//     return false
// }
//     }
//     return true  
// }
// console.log(checkpalendrome('malayalam'))



//find the largest 3 digit substring in the string
// let  num = "6777133339"
// let res  = "";
// for(let i = 0 ; i < num.length; i ++){
//     if(num[i] === num[i+1] && num[i+1] == num[i+2]){
//         let triple = num[i] + num[i] + num[i]
//         if(triple > res){
//              res = triple
//         }
//     }
// }
// console.log(res)


//  let str = 'hello world'

// let word = str.split(' ')
// let result = []
// for(let i = 0 ; i < word.length ; i++){
//     let words = word[i];
//     let reversed = ""
//     for(let j = words.length-1 ; j >= 0 ; j--){
//         reversed += words[j]
//     }
//     result.push(reversed)
// }
// console.log(result.join(' '))