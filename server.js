const http = require('http');
http.createServer((req, res) => {
  res.end('Hello from Jenkins pipeline');
}).listen(3000, () => console.log('Server is listening on port 3000'));
