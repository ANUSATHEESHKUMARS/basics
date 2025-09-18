class Node {
    constructor(value){
        this.value = value;
        this.next = null
    }
}
class LL{
    constructor(){
        this.head = null
    }
    //append
    append(value){
        const newNode = new Node(value)
        if(!this.head){
            this.head = newNode;
            return
        }
        let current = this.head;
        while(current.next){
            current = current.next
        }
        current.next = newNode
    }
    //prepend
    prepend(value){
        const newNode = new Node(value)
        newNode.next = this.head;
        this.head = newNode
    }
    //reverse
    reverse(){
        let prev = null;
        let current = this.head;
        while(current){
            let next = current.next;
            current.next = prev;
            prev = current;
            current = next
        }
        this.head = prev
    }
    //remove
    remove(value){
       if(!this.head){
        return
       }
       if(this.head.value == value){
        this.head = this.head.next;
        return
    }
       let current = this.head;
        while(current.next && current.next.value === value){
        current = current.next
    }
       if(current.next){
       current.next = current.next.next
    }
}
//removeduplicates
removedup(){
    let current = this.head;
    let prev = null
    let seen = new Set()
    while(current){
        if(seen.has(current.value)){
            prev.next = current.next
        }else{
            seen.add(current.value)
            prev = current
        }
        current = current.next
    }
}

//insertIndex
insertIndex(index , value){
    const newNode = new Node(value);
    if(index < 0){
        console.log('invalid index')
        return
    }
    if(index == 0){
        newNode.next  = this.head;
        this.head = newNode
        return
    }
    let current = this.head;
    let count = 0
    while(current && count < index -1){
        current = current.next;
        count ++
    }
    newNode.next = current.next
    current.next = newNode
}
//print
    print(){
        let result = ''
        let current = this.head;
        while(current){
            result += current.value + '- - - >'
            current = current.next
        }
        console.log(result + 'null')
    }
    
    //insertMid
    insertMid(value){
        let fast = this.head;
        let slow = this.head;
        while(fast.next && fast.next.next){
             slow =  slow.next
             fast = fast.next.next;
        }
        const newNode = new Node(value)
        newNode.next = slow.next;
        slow.next = newNode
    }
    //removeMid
  removeMid(){
      if(!this.head || !this.head.next){
          this.head = null
          return
      }
      let fast = this.head;
      let slow = this.head;
      let prev = null
      while(fast && fast.next){
          prev = slow;
          slow = slow.next;
          fast = fast.next.next
      }
      prev.next = slow.next
  }
  //findcycle
  findcycle(){
      let fast = this.head;
      let slow = this.head;
      while(fast && fast.next){
          slow = slow.next;
          fast = fast.next.next
          if(slow == fast){
              return true
          }
      }
      return false
  }
}
const ll = new LL()
ll.append(7)
ll.append(8)
ll.append(9)
ll.append(9)
ll.append(5)
ll.reverse()
ll.remove(100)
ll.removedup()
ll.insertIndex(1 , 200)
ll.insertMid(1000)
ll.removeMid()
console.log(ll.findcycle())
ll.print()

