// let str = "hello hi     sreeshma";
// let res = ""
// for(let char of str){
//     if(char !== " "){
//       res += char
//     }
// }
// // console.log(res)

// let str = "stsdsfgdsmalayalamdfmsssspacapsssspsaammsdfsaaaas"
// function checkpalendrome(str){
//     for(let i = 0 ; i < str.length ; i ++){
//         if(str[i] !== str[str.length-1-i]){
//             return false
//         }
//     }
//     return true
// }
// function longestword(str){
//     let longest = ""
//     for(let i = 0 ; i < str.length ; i++){
//         for(let j = i ; j < str.length ; j++){
//             let substring = str.substring(i,j)
//             if(checkpalendrome(substring) && substring.length > longest.length){
//                 longest = substring
//             }
//         }
//     }
//     return longest
// }
// console.log(longestword(str))

// let str = "anuaaadbbbanuvivennnnanu";
// let freq = {}
// for(let i = 0 ; i < str.length ; i++){
//     for(let j = i ; j < str.length ; j++){
//         let sub  = str.substring(i,j)
//         if(sub.length > 1){
//         freq[sub] = (freq[sub] ||0) + 1            
//         }
//     }
// }
// let longest = "";
// for(let char in freq){
//     if(freq[char] > 1){
//         if(char.length > longest.length){
//             longest = char
//         }
//     }
// }
// console.log(longest)



// function check(str){
//     let stack = []
//     let res = "";
//     for(let char of str){
//         stack.push(char)
//     }
//     while(stack.length > 0){
//         res += stack.pop()
//     }
//     return res
// }
// let str = "hello"
// console.log(check(str))

// const arr = [3, 4, 67, 7, 9, 90];
// const freq = {};

// // Count frequencies
// for (let num of arr) {
//   freq[num] = (freq[num] || 0) + 1;
// }

// // Find and print even numbers that repeat
// for (let num in freq) {
//   if (freq[num] > 1 && Number(num) % 2 == 0) {
//     console.log(num);
//   }
// }

// console.log(freq);


//split sting without methode 


// let str = "hello my name is Nidhin";
// let current = ""
// let word = [];
// let index = 0;
 
// for(let i = 0 ; i <= str.length ; i++){
//     if(i == str.length || str[i] == " "){
//         if(current !== " "){
//              word[index] = current
//              index ++
//              current= ""
//         }
//     }else{
//         current += str[i]
//     }
// }
//     console.log(word)