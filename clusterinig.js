// const cluster = require('cluster');
// const http = require('http');
// const os = require('os');

// if (cluster.isMaster) {
//   // Master process
//   const numCPUs = os.cpus().length;
//   console.log(`Master running with PID: ${process.pid}`);
//   console.log(`Forking ${numCPUs} workers...`);

//   // Create workers
//   for (let i = 0; i < numCPUs; i++) {
//     cluster.fork();
//   }

//   // If a worker dies, restart it
//   cluster.on('exit', (worker) => {
//     console.log(`Worker ${worker.process.pid} died. Restarting...`);
//     cluster.fork();
//   });

// } else {
//   // Worker processes
//   http.createServer((req, res) => {
//     res.writeHead(200);
//     res.end(`Hello from worker ${process.pid}\n`);
//   }).listen(3000);

//   console.log(`Worker started with PID: ${process.pid}`);
// }

