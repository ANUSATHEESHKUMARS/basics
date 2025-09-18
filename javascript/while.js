// print one to 10 using while loop
// let i = 0;
// while(i <= 10){
//     console.log(i)
//     i++
// }

//find the sum of 10 numbers using while loop

// let i = 1, sum = 0;
// while(i <= 10){
//     sum += i
//     i++
// }
// console.log(sum)


//multiplication table of a number 
// let num = 5 , i = 1;
// while(i <= 10){
//     console.log(`${num} x ${i} = ${num * i}`);
//     i++
// }

//reverse a number using while loop                                                
// let num = 1234 , rev = 0;
// while(num > 0){
//     let digit = num % 10;
//     rev = rev * 10 + digit
//     num = Math.floor(num/10)
// }
// console.log(rev)


// count digits in a number 
// let num = 123456 , count = 0
// while(num > 0){
//     num = Math.floor(num / 10);
//     count ++
// }
// console.log(count)


// let i = 1;
// while (i <= 50) {
//     if (i % 2 === 0) console.log(i);
//     i++;
// }


//check if the number is a palendrome 

// let i = 0 , isPrime = true , num = 44;
// while(i < num){
// if(num % i == 0){
//     isPrime  = false
//     break
// }
// i++
// }
// console.log(isPrime ? "prime" : "not prime")

// let nums = [3 ,6 ,7, 8]
// let left = 0 , right = nums.length-1
// while(left < right){
//     [nums[left],nums[right]] = [nums[right],nums[left]]
//     left ++;
//     right--
// }
// console.log(nums)







// var varible = function(arr){
//     let res  = [...arr]
    
//     for(let i = 0 ; i < arr.length ; i++){
//        let  j = Math.floor(Math.random() * (i+1));
//         [res[i],res[j]] = [res[j],res[i]]
//     }
//     return res
// }
// let arr = [4,5 ,6 ,8, 9,0]
// console.log(varible(arr))
// console.log(varible(arr))
// console.log(varible(arr))






