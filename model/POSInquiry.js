const mongoose = require('mongoose')


const posInquirySchema = new mongoose.Schema({
    fullName : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    location: {
        type: String,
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
    experience : {
        type: Number,
        required: true
    },
    whyPOS : {
        type: String,
        required: true
    },

}, {
    timestamps: true
})

const posInquiry = mongoose.model('posInquiry', posInquirySchema);

module.exports = posInquiry