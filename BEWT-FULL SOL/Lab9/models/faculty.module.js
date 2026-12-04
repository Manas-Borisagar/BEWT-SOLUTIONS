const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
    name: String,
    designation: String,
    qualification: String,
    experience: String,
    workingSince: String
});

module.exports = mongoose.model('Faculty', facultySchema, 'du-faculties');  