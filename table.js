const http = require('http');

http.createServer(function (request, response) {
  response.writeHead(200, { 'Content-Type': 'text/html' });
  response.write("<h1>Asiakastiedot</h1>");
  response.write("<table border='1' style='border-collapse:collapse;'>");
  response.write("<tr><th>Nimi</th><th>Osoite</th><th>Kaupunki</th></tr>");
  response.write("<tr><td>Matti Meikäläinen</td><td>Timotie 1, as 10</td><td>Tampere</td></tr>");
  response.write("<tr><td>Maija Virtanen</td><td>Asematie 12</td><td>Kiljava</td></tr>");
  response.write("</table>");
  response.end();
}).listen(8081);

console.log("Server running at http://127.0.0.1:8081/");
