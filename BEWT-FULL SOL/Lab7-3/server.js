const http = require("http");

const fs = require("fs");

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        fs.readFile("contact.txt", (err, data) => {
            if (err) {
                res.end("Error reading file")
            }
            res.end(data);
        })
    }
    else if (req.url === "/about") {
        res.end("Abput page")
    }
})

server.listen(5001);