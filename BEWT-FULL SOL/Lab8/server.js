const express = require('express');
const fs = require('fs');
const app = express();

app.get('/', (req, res) => (
    res.send({
        success: true,
        msg: "Hello World"
    })
));
app.get('/about', (req, res) => (
    res.send({
        success: true,
        msg: "Hello About"
    })
));
app.get('/contact', (req, res) => (
    res.send({
        success: true,
        msg: "Hello Contact"
    })
));
app.get('/company', (req, res) => (
    res.send({
        success: true,
        msg: "Hello Company"
    })
));
app.get('/products', (req, res) => (
    res.send({
        success: true,
        msg: "Hello Products"
    })
));
app.get('/career', (req, res) => (
    res.send({
        success: true,
        msg: "Hello Career"
    })
));
app.get('/txt', (req, res) => (
    fs.readFile("contact.txt", (err, data) => {
        if (err) {
            res.send("Error reading file")
        }
        res.send(data);
    })
));

app.listen(3000);