const mongoose = require('mongoose')


const loanSchema = new mongoose.Schema({

    fullName : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    businessName : {
        type: String,
        required: true
    },
    businessType : {
        type: String,
        required: true
    },
    businessStatus : {
        type: String,
        enum: ['I already run a business', 'I want to start a business'],
        required: true
    },
    borrowAmount: {
        type: Number,
        required: true
    },
    loanReason : {
        type: String,
        required: true
    },
    bvn : {
        type: String,
        required: true
    },
    nin : {
        type: String,
        required: true
    },
    bankName : {
        type: String,
        required: true
    },
    accountNumber : {
        type: String,
        required: true
    },
    accountName : {
        type: String,
        required: true
    },
    paymentDate : {
        type: Date,
        required: true
    },
    repaymentAgreement : {
        type: Boolean,
        default: false,
        required: true
    },

}, {
    timestamps: true
})

const Loans = mongoose.model('Loans', loanSchema);

module.exports = Loans