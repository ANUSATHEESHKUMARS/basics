// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null
//     }
// }
// class LL{
//     constructor(){
//         this.head = null
//     }
//     //append
//     append(value){
//         const newNode = new Node(value);
//         if(!this.head){
//             this.head = newNode
//             return;
//         }
//         let current = this.head;
//         while(current.next){
//             current = current.next;
//         }
//         current.next = newNode
//     }
//     //prepend
//     prepend(value){
//         const newNode = new Node(value)
//         newNode.next = this.head;
//         this.head = newNode
//     }
//     //removedup
//     removedup(){
//         let seen = new Set();
//         let current = this.head;
//         let prev = null;
//         while(current){
//             if(seen.has(current.value)){
//                 prev.next = current.next;
//             }else{
//                 seen.add(current.value)
//                 prev = current
//             }
//             current = current.next
//         }
//     }
//     //cycle
//     checkcycle(){
//         let fast = this.head;
//         let slow = this.head;
//         while(fast && fast.next){
//             slow = slow.next;
//             fast = fast.next.next
//             if(slow == fast){
//                 return true
//             }
//         }
//         return false
//     }
//     //insertMId
//    insertMid(value){
//        let fast = this.head;
//        let slow = this.head;
//        while(fast.next && fast.next.next){
//            slow = slow.next;
//            fast = fast.next.next
//        }
//        const newNode = new Node(value)
//        newNode.next = slow.next;
//        slow.next = newNode
//    }
//  removebyvalue(value){
//      if(!this.head){
//          return
//      }
//      if(this.head.value == value){
//          this.head = this.head.next
//          return
//      }
//      let current = this.head
//      while(current.next && current.next.value !== value){
//          current = current.next
//      }
//      if(current.next){
//          current.next = current.next.next
//      }
     
//  }
//    //reverse
//     reverse(){
//         let prev = null;
//         let current = this.head;
//         while(current){
//             let next = current.next ;
//             current.next = prev;
//             prev = current;
//             current = next
//         }
//         this.head = prev
//     }
//     //print
//     print(){
//         let res = "";
//         let current = this.head;
//         while(current){
//             res += current.value + "--->"
//             current  = current.next
//         }
//         console.log(res , "null")
//     }
//     insertindex(index , value){
//         const newNode = new Node(value)
//         if(index == 0){
//             newNode.next = this.head;
//             this.head = newNode
//             return
//         }
//         let current = this.head;
//         let count = 0
//         while(current && count < index -1){
//             current = current.next;
//             count ++
//         }
//         if(!current){
//             console.log('not fount index')
//             return;
//         }
//         newNode.next = current.next;
//         current.next = newNode
//     }
  
// }

// const L = new LL()
// L.append(3);
// L.append(31);
// L.append(33);
// L.append(33);
// L.append(33);
// L.append(7);
// L.prepend(88)
// L.reverse()
// L.removedup()
// L.insertMid(77777)
// console.log(L.checkcycle())
// L.insertindex(2,6666)
// L.removebyvalue(88)
// L.print()


//remove duplicates in a linked list
// class Node {
//     constructor(value){
//         this.value = value;
//         this.next = null;
//     }
// }
// function removeduplicates(head){
//     let current = head;
//     let freq = {};
//     while(current){
//         freq[current.value] = (freq[current.value] || 0) + 1
//         current = current.next;
//     }
//     let dummy = new Node(0)
//     dummy.next = head;
//     let prev = dummy;
//     current = head
    
//     while(current){
//         if(freq[current.value] > 1){
//             prev.next = current.next
//         }else{
//             prev = current
//         }
//         current = current.next
//     }
//     return dummy.next
// }


// let head = new Node(1);
// head.next = new Node(2);
// head.next.next = new Node(3);
// head.next.next.next = new Node(2);
// head.next.next.next.next = new Node(4);
// head.next.next.next.next.next = new Node(3);
// head.next.next.next.next.next.next = new Node(5);

// let result = removeduplicates(head);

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