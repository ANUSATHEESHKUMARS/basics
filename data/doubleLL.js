// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null;
//         this.prev = null
//     }
// }
// class DLL{
//     constructor(){
//         this.head = null;
//         this.tail = null;
//         this.size = 0
//     }
//     append(value){
//         const newNode = new Node(value);
//         if(!this.head){
//             this.head = newNode
//             this.tail = newNode
//         }else{
//             newNode.prev = this.tail;
//             this.tail.next = newNode;
//             this.tail = newNode
//         }
//         this.size ++
//     }
//     print(){
//         let current = this.head;
//         let result = '';
//         while(current){
//             result += current.value + "<--->"
//             current = current.next
//         }
//         console.log(result + 'null')
//     }
//   prepend(value){
//       let newNode = new Node(value);
//       if(!this.head){
//           this.head = newNode;
//           this.tail = newNode;
//       }else{
//           newNode.next = this.head;
//           this.head.prev = newNode;
//           this.head = newNode;
//       }
//       this.size ++
//   }
// insertAt(index , value){
//     if(index < 0 || index >= this.size){
//         console.log('invalid index')
//         return;
//     }
//     if(index == 0){
//         this.prepend(value)
//         return
//     }
//     if(index == this.size){
//         this.append(value)
//         return
//     }
//     let current = this.head;
//     const newNode = new Node(value)
//     for(let i = 0 ; i < index ; i++){
//         current = current.next;
//     }
//     let prevNode = current.prev;
//     prevNode.next = newNode;
//     newNode.prev = prevNode;
//     newNode.next = current;
//     current.prev = newNode
//     this.size ++
// }
// deleteAt(index){
//    if(index < 0 || index > this.size){
//        console.log('invalid index')
//        return;
//    } 
//    if(index == 0){
//        if(this.head == this.tail){
//            this.head = null;
//            this.tail = null;
//    }else{
//        this.head = this.head.next;
//        this.head.prev = null
//    }
//    this.size --
//    return
//        }
//        if(index == this.size -1){
//            this.tail = this.tail.prev;
//            this.tail.next = null
//            this.size --
//            return;
//        }
//        let current = this.head;
//        for(let i = 0 ; i < index ; i++){
//            current = current.next;
//        }
//        let prevNode = current.prev;
//        let nextNode = current.next;
//        prevNode.next = nextNode;
//        nextNode.prev = prevNode
//        this.size --
//    }
   
// insertMiddle(value){
//     if(this.size == 0){
//         this.append(value)
//         return;
//     }
//     const mid = Math.floor(this.size / 2)
//     const newNode = new Node(value)
    
//     let current = this.head;
//     for(let i = 0 ; i < mid ; i++){
//         current = current.next;
//     }
//     let prevNode = current.prev;
//     prevNode.next = newNode;
//     newNode.prev = prevNode;
//     newNode.next = current;
//     current.prev = newNode
//     this.size ++
// }
// deleteMid(){
//     if(this.size == 0){
//         console.log('list is empty')
//         return;
//     }
//     const mid = Math.floor(this.size /2)
//     let current = this.head;
    
//     for(let i = 0 ; i < mid ; i++){
//         current = current.next
//     }
//     if(this.head == this.tail){
//         this.head = null
//         this.tail = null
//     }
//     let prevNode = current.prev;
//     let nextNode = current.next;
    
//     if(prevNode) prevNode.next = nextNode;
//     if(nextNode) nextNode.prev = prevNode
//     if(current == this.head) this.head = nextNode
//     if(current == this.tail) this.tail = prevNode 
//     this.size --
//   }
// }
// const l = new DLL()
// l.append(8)
// l.append(878);
// l.append(9)
// l.prepend(888)
// l.insertAt(2 , 99)
// // l.deleteAt(1)
// l.insertMiddle(777)
// l.deleteMid()
// l.print()