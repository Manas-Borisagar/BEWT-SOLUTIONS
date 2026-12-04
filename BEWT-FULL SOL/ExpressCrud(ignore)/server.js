const express = require('express');

const app = express();

app.use(express.json());

// GET ALL
app.get('/student', (req, res) => {
    res.status(200).json({
        success: true,
        msg: "Get all route matched"
    });
});

// GET BY ID
app.get('/student/:id', (req, res) => {
    res.status(200).json({
        success: true,
        msg: `Get by id route matched with id: ${req.params.id}`
    });
});

// CREATE
app.post('/student', (req, res) => {
    console.log(req.body);
    res.status(201).json({
        success: true,
        msg: "Post route matched" + req.body,
        data: req.body
    });
});

// UPDATE
app.put('/student/:id', (req, res) => {
    res.status(200).json({
        success: true,
        msg: `Update route matched with id: ${req.params.id}`,
        data: req.body
    });
});

// DELETE
app.delete('/student/:id', (req, res) => {
    res.status(200).json({
        success: true,
        msg: `Delete route matched with id: ${req.params.id}`
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
