// class Stack {
//   constructor() {
//     this.stack = [];
//   }
//   push(value) {
//     this.stack.push(value);
//   }
//   pop() {
//     if (this.isEmpty()) {
//       return "stack is underflow";
//     } else {
//       return this.stack.pop();
//     }
//   }
//   peek() {
//     if (this.isEmpty()) {
//       return "stack is empty";
//     } else {
//       return this.stack[this.stack.length - 1];
//     }
//   }
//   isEmpty() {
//     return this.stack.length === 0;
//   }
//   print() {
//     console.log(this.stack);
//   }
// }
// const s = new Stack();
// s.push(4);
// s.push(34);
// s.push(43);
// s.push(41);
// s.pop();
// console.log(s.peek());
// s.print();

//implement the undo redo functionality of text editor 

// class TextEditor{
//     constructor(){
//         this.content = "";
//         this.undostack = []
//         this.redostack = []
//     }
//     type(text){
//         this.undostack.push(this.content)
//         this.content += text;
//         this.redostack = []
//     }
//     undo(){
//         if(this.undostack.length === 0){
//             console.log('undostack is empty')
//             return;
//         }
//         this.redostack.push(this.content)
//         this.content = this.undostack.pop()
//         }
//         redo(){
//             if(this.redostack.length === 0){
//                 console.log('redostack is empty')
//                 return
//             }
//             this.undostack.push(this.content)
//             this.content = this.redostack.pop()
//     }
//     show(){
//         console.log(this.content)
//     }
// }
// const editor = new TextEditor()
// editor.type('hello')
// editor.type('world')
// editor.undo()
// editor.undo()
// editor.undo()
// editor.show()