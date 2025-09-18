//array flattening
let arr = [2, 3, [6, 7], 7, [6, 9]];
function flatten(arr){
    let result = []
    for(let i = 0 ; i < arr.length ; i++){
        if(Array.isArray(arr[i])){
            result = result.concat(flatten(arr[i]))
        }else{
            result.push(arr[i])
        }
    }
    return result
}
console.log(flatten(arr))


let obj = {
    user1: {
        name: "Anu",
        age: 25,
        address: {
            city: "Tvm",
            zip: 695001
        }
    },
    user2: {
        name: "Ammu",
        age: 22,
        address: {
            city: "Kochi",
            zip: 682001
        }
    }
};

//object flattening

function flattenobj(obj){
    let freq = {}
    for(let char in obj){
        if(typeof obj[char] == "object" && obj[char] !== null && !Array.isArray(obj[char])){
            let innerval = flattenobj(obj[char])
            for(let char in innerval){
                freq[char] = innerval[char]
            }
        }else{
            freq[char] = obj[char]
        }
    }
    return freq
}
console.log(flattenobj(obj))