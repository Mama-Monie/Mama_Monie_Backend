const mongoose = require('mongoose')


const volunteerSchema = new mongoose.Schema({
    fullName : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    volunteerExperience : {
        type: String,
        enum: ['yes', 'no'],
        required: true
    },
    program : {
        type: String,
        enum: ['Vocational Skills', 'Financial Literacy', 'Digital Empowerment'],
        required: true
    },
    businessLocation: {
        type: String,
        required: true
    },
    phoneNumber : {
        type: String,
        required: true
    },
    experienceOrSkills : {
        type: String,
        required: true
    },
    interest : {
        type: String,
        required: true
    },
    available : {
        type: String,
        required: true
    },

},{
    timestamps: true
})

const Volunteers = mongoose.model('Volunteers', volunteerSchema);

module.exports = Volunteers