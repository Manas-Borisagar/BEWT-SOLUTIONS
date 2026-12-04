const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url == '/greet') {
        res.end('Hello World');
    }
    if (req.url == '/home') {
        res.end('Hello Home');
    }
    if (req.url == '/about') {
        res.end('Hello About');
    }
    if (req.url == '/contact') {
        res.end('Hello Contact');
    }
    if (req.url == '/company') {
        res.end('Hello Company');
    }
});

server.listen(3001, () => {
    console.log("Server started @3001"); // curl http://localhost:3001/greet
})