const http = require('http');

http.createServer(function (request, response) {
  response.writeHead(200, { 'Content-Type': 'text/html' });

  if (request.url === "/helloworld") {
    response.write("<h1>Hello world in HTML</h1>");
  } else if (request.url === "/homepage") {
    response.write("<h1>HOMEPAGE</h1>");
  } else if (request.url === "/about") {
    response.write("<p>Tämä on About-sivu</p>");
  } else if (request.url === "/contacts") {
    response.write("<p>Ota yhteyttä: etunimi.sukunimi@laurea.fi</p>");
  } else {
    response.write("<p>404 Sivua ei löytynyt</p>");
  }

  response.end();
}).listen(8081);

console.log("Server running at http://127.0.0.1:8081/");

