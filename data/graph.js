// class graph{
//     constructor(){
//         this.adjacent = {}
//     }
//     addvertex(vertex){
//         if(!this.adjacent[vertex]){
//             this.adjacent[vertex] = []
//         }
//     }
//     addedge(v1,v2,weight){
//         this.addvertex(v1)
//         this.addvertex(v2)
//         this.adjacent[v2].push({node : v1, weight : weight})
//         this.adjacent[v1].push({node : v2 , weight : weight})
//     }
//     print(){
//         for(let vertex in this.adjacent){
//             console.log(vertex ,this.adjacent[vertex])
//         }
//     }
// }
// const n = new graph()
// n.addedge('A','B',10)
// n.addedge('A','D',56)
// n.addedge('A','B',10)
// n.addedge('B','H',56)
// n.print()
