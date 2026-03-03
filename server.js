const http = require("http");
 http.createServer((req, res) => {
  res.end("<h1>hello Node !!!!</h1>\n");
}).listen(3000)
