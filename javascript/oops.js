// //example of a class

// class Car {
//     constructor(name){
//         this.name = name;
//     }
//     start(){
//         console.log(`${this.name} is started`)
//     }
// }
// const car1 = new Car('bmw')
// car1.start()

// //example of prototype
// function car(name,color){
//     this.name = name;
//     this.color = color;
// }
// car.prototype.start = function(){
//     console.log(this.name + " " + "started")
// }
// const car2 = new car('bmw')
// car2.start()

//encapsulation

// class BankAccount{
//     #balance = 0;
//     deposite(amount){
//      this.#balance += amount
//     }
//     getbalance(){
//         return this.#balance
//     }
// }
// const account = new BankAccount()
// account.deposite(400)
// console.log(account.getbalance())
// Parent (base) class

//inheretance

// class Vehicle{
//     move(){
//         console.log('vehicle is moving')
//     }
// }
// class car extends Vehicle{
//     hone(){
//         console.log('hone')
//     }
// }
// const bike = new car()
// bike.move()

//overriding

// class Animal{
//     sound(){
//         console.log('sound heavy')
//     }
// }
// class dog extends Animal{
//     sound(){
//         console.log('bark')
//     }
// }
// const n = new dog()
// n.sound()


//abstraction 

// class pays{
//   makepayment(){
//     throw "must implement"
//   }
  
// }
// class payment extends pays{
//   makepayment(){
//     console.log('payment throw via')
//   }
// }
// const p = new payment()
// p.makepayment()