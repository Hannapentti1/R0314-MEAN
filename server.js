const http = require('http');

http.createServer(function (request, response) {
  response.writeHead(200, { 'Content-Type': 'text/plain' });
  response.write("Hello World from Node.js server!");
  response.end();
}).listen(8081);

console.log("Server running at http://127.0.0.1:8081/");
