const mongoose = require('mongoose')


const donateSchema = new mongoose.Schema({

    fullName : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    anonymousDonation : {
        type: Boolean,
        default: false,
    },
    frequency : {
        type: String,
        enum: ['One-time', 'Monthly'],
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    reference: {
    type: String,
    required: true,
  },
    status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },

}, {
    timestamps: true
})

const Donate = mongoose.model('Donate', donateSchema);

module.exports = Donate