const mongoose = require('mongoose')


const partnershipSchema = new mongoose.Schema({
    companyName : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    contactEmail: {
        type: String,
        required: true
    },
    phoneNumber : {
        type: String,
        required: true
    },
    partnerType : {
        type: String,
        required: true
    },
    partnershipProposal : {
        type: String,
        required: true
    },

}, {
    timestamps: true
})

const Partnership = mongoose.model('Partnership', partnershipSchema);

module.exports = Partnership