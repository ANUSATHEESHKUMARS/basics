// class Node {
//   constructor(value) {
//     this.value = value;
//     this.next = null;
//   }
// }
// class LL {
//   constructor() {
//     this.head = null;
//   }
//   append(value) {
//     const newNode = new Node(value);
//     if (!this.head) {
//       this.head = newNode;
//       return;
//     }
//     let current = this.head;
//     while (current.next) {
//       current = current.next;
//     }
//     current.next = newNode;
//   }
//   prepend(value) {
//     const newNode = new Node(value);
//     newNode.next = this.head;
//     this.head = newNode;
//   }
//   removeduplicates() {
//     let seen = new Set();
//     let prev = null;
//     let current = this.head;
//     while (current) {
//       if (seen.has(current.value)) {
//         prev.next = current.next;
//       } else {
//         seen.add(current.value);
//         prev = current;
//       }

//       current = current.next;
//     }
//   }
//   insertMid(value) {
//     let fast = this.head;
//     let slow = this.head;
//     while (fast.next && fast.next.next) {
//       slow = slow.next;
//       fast = fast.next.next;
//     }
//     const newNode = new Node(value   );
//     newNode.next = slow.next;
//     slow.next = newNode;
//   }
//   reverse() {
//     let prev = null;
//     let current = this.head;
//     while (current) {
//       let next = current.next;
//       current.next = prev;
//       prev = current;
//       current = next;
//     }
//     this.head = prev;
//   }

//   print() {
//     let res = "";
//     let current = this.head;
//     while (current) {
//       res += current.value + " -> ";
//       current = current.next;
//     }
//     console.log(res + "null");
//   }
//   removemid() {
//     if (!this.head || !this.head.next) {
//       this.head = null;
//       return;
//     }
//     let fast = this.head;
//     let slow = this.head;
//     let prev = null;
//     while (fast && fast.next) {
//       fast = fast.next.next;
//       prev = slow;
//       slow = slow.next;
//     }
//     prev.next = slow.next;
//   }
//   iscyclic() {
//     let fast = this.head;
//     let slow = this.head;
//     while (fast && fast.next) {
//       slow = slow.next;
//       fast = fast.next.next;
//       if (slow == fast) {
//         return true;
//       }
//     }
//     return false;
//   }
// }
// const l = new LL();
// l.append(43);
// l.append(5);
// l.append(5);
// l.prepend(59);
// // l.reverse()
// l.insertMid(5555);
// l.removemid(5555);
// console.log(l.iscyclic());
// // l.removeduplicates()
// // l.print()

// class Node {
//   constructor(value) {
//     this.value = value;
//     this.next = null;
//   }
// }
// class LL {
//   constructor() {
//     this.head = null;
//   }
//   append(value) {
//     const newNode = new Node(value);
//     if (!this.head) {
//       this.head = newNode;
//       return;
//     }
//     let current = this.head;
//     while (current.next) {
//       current = current.next;
//     }
//     current.next = newNode;
//   }
//   prepend(value) {
//     const newNode = new Node(value);
//     newNode.next = this.head;
//     this.head = newNode;
//   }
//   removeduplicate() {
//     let seen = new Set();
//     let prev = null;
//     let current = this.head;
//     while (current) {
//       if (seen.has(current.value)) {
//         prev.next = current.next;
//       } else {
//         seen.add(current.value);
//         prev = current;
//       }
//       current = current.next;
//     }
//   }

//   reverse() {
//     let prev = null;
//     let current = this.head;
//     while (current) {
//       let next = current.next;
//       current.next = prev;
//       prev = current;
//       current = next;
//     }
//     this.head = prev;
//   }
//   iscyclic() {
//     let fast = this.head;
//     let slow = this.head;
//     while (fast && fast.next) {
//       slow = slow.next;
//       fast = fast.next.next;
//       if (slow == fast) {
//         return true;
//       }
//     }
//     return false;
//   }
//   print() {
//     let current = this.head;
//     let result = "";
//     while (current) {
//       result += current.value + "-->";
//       current = current.next
//     }
//     console.log(result + "null");
//   }
// }
// const num = new LL();
// num.append(5);
// num.append(61);
// num.append(1);
// num.append(4);
// num.print();




// merge to linked list 

// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null
//     }
// }

// let l1 = new Node(1)
// l1.next = new Node(3)
// l1.next.next = new Node(5)

// let l2 = new Node(2)
// l2.next = new Node(4)
// l2.next.next = new Node(6);

// function print(head){
//     let result = ""
//     let current = head;
//     while(current){
//         result += current.value +'--->';
//         current =  current.next;
//     }
//     console.log(result +'null')
// }


// function merge(l1 , l2){
//     let dummy = new Node(0);
//     let current = dummy
//     while(l1 && l2){
//         if(l1.value < l2.value){
//             current.next = l1;
//             l1 = l1.next;
//         }else{
//             current.next = l2
//             l2 = l2.next
//         }
//         current = current.next;
//     }
//     current.next = l1 || l2
//     return dummy.next
// }

// let m = merge(l1 , l2)
// print(m)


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


// // how to sort a linkedlist

// class Node {
//     constructor(value){
//         this.value = value;
//         this.next = null;
//     }
// }

// function sort(head){
//     if(!head || !head.next)return head;
//     let swapped = true;
//     while(swapped){
//         swapped = false;
//         let current = head;
//         while(current.next){
//             if(current.value > current.next.value){
//                 let temp = current.value;
//                 current.value = current.next.value;
//                 current.next.value = temp
//                 swapped = true
//             }
//             current = current.next;
//         }
//     }
//     return head
// }


// let head = new Node(4);
// head.next = new Node(2);
// head.next.next = new Node(5);
// head.next.next.next = new Node(1);
// head.next.next.next.next = new Node(3);

// let result = sort(head);

// function print(head){
//     let res = []
//     let current = head
//     while(current){
//         res.push(current.value)
//         current = current.next 
//     }
//     console.log(res)
// }

// print(result)



// 




// class Node {
//     constructor(value) {
//         this.value = value;
//         this.next = null;
//     }
// }
// function sort(head){
//     if(!head || !head.next){
//         return head
//     }
//     let swapped = true;
//     while(swapped){
//         swapped = false
//         let current = head;
//         while(current.next){
//             if(current.value > current.next.value){
//                 let temp = current.value;
//                 current.value = current.next.value
//                 current.next.value = temp
//                 swapped = true
//             }
//             current = current.next
//         }
//     }
//     return head
// }

// function insertMiddle(head , value){
//     let fast = head;
//     let slow = head;
//     while(fast.next && fast.next.next){
//         slow = slow.next;
//         fast = fast.next.next
//     }
//     let newNode = new Node(value)
//     newNode.next = slow.next;
//     slow.next = newNode
    
//     return head
// }
// function findMiddle(head){
//     let fast = head;
//     let slow = head;
//     while(fast && fast.next){
//         slow = slow.next;
//         fast = fast.next.next
//     }
//     return slow.value
// }
// function removeindex(index){
//     if(index < 0){
//         console.log('invalid index')
//         return head
//     }
//     if(index === head){
//         head = head.next
//         return head;
//     }
//     let current = head;
//     let prev = null;
//     for(let i = 0 ; i < index ; i++){
//         if(!current){
//             console.log('not found')
//             return head
//         }
//         prev = current
//         current = current.next
//     }
//     prev.next = current.next
//     return head
// }


// function print(head){
//     let result = []
//     let current = head
//     while(current){
//         result.push(current.value)
//         current = current.next
//     }
//     console.log(result)
// }
// // Create linked list: 1 → 2 → 3 → 4 → 5
// let head = new Node(1);
// head.next = new Node(2);
// head.next.next = new Node(3);
// head.next.next.next = new Node(4);
// head.next.next.next.next = new Node(5);
// console.log(insertMiddle(head , 77))
// console.log(findMiddle(head)); // Output: 3

// let result = removeindex(2)
// print(result)


