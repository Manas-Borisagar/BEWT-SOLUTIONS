
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fac = require('./models/faculty.module');
const authMiddleware = require('./middlewares/authMiddleware');
const cors = require('cors');

dotenv.config();

const app = express();
// app.use(authMiddleware);
app.use(express.json());
app.use(cors());

// GET ALL
app.get('/getAll', async (req, res) => {
    try {
        const data = await fac.find();

        res.send({
            success: true,
            data: data
        });

    } catch (err) {
        res.status(500).send({
            success: false,
            msg: err.message
        });
    }
});

// GET BY ID
app.get('/getById/:id', async (req, res) => {
    try {
        const data = await fac.findById(req.params.id);

        res.send({
            success: true,
            data: data
        });

    } catch (err) {
        res.status(500).send({
            success: false,
            msg: err.message
        });
    }
});

// CREATE
app.post('/create', async (req, res) => {
    try {
        const data = await fac.create(req.body.data);
        console.log(req.body.data);
        res.status(201).send({
            success: true,
            msg: "Faculty created successfully",
            data: data
        });

    } catch (err) {
        res.status(500).send({
            success: false,
            msg: err.message
        });
    }
});

// UPDATE
app.put('/update/:id', async (req, res) => {
    try {
        const data = await fac.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.send({
            success: true,
            msg: "Faculty updated successfully",
            data: data
        });

    } catch (err) {
        res.status(500).send({
            success: false,
            msg: err.message
        });
    }
});

// DELETE
app.delete('/delete/:id', async (req, res) => {
    try {
        const data = await fac.findByIdAndDelete(req.params.id);

        res.send({
            success: true,
            msg: "Faculty deleted successfully",
            data: data
        });

    } catch (err) {
        res.status(500).send({
            success: false,
            msg: err.message
        });
    }
});

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("DB Connected");

        app.listen(3006, () => {
            console.log("Server running at http://localhost:3006");
        });

    } catch (err) {
        console.log("Error connecting DB:", err);
    }
};

connectDB();
