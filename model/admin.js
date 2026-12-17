const mongoose = require('mongoose')


const adminSchema = new mongoose.Schema({
    firstName : {
        type: String,
        required: true
    },
    lastName : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password : {
        type: String,
        required: true
    },
    isVarified: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Inactive'
    },
    otp: {
        type: String
    },
    otpExpiresAt: {
        type: Date
    },


}, {
    timestamps: true
})

const Admin = mongoose.model('Admin', adminSchema);

module.exports = Admin