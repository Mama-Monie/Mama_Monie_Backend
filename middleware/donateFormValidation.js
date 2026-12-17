const Joi = require('joi')
const Donate = require('../model/donate')
const { validate, fields, limits } = require('./Validate')

const frequencyOptions = Donate.schema.path('frequency').enumValues

const donateSchema = Joi.object({
    
    fullName: fields.name.allow('', null),
    email: fields.email.required(),
    anonymousDonation: Joi.boolean().default(false),
    frequency: Joi.string().trim().valid(...frequencyOptions).default(frequencyOptions[0]),
    amount: Joi.number().integer().min(limits.minDonation).max(limits.maxDonation).required().messages({
        'number.min': `Minimum donation is ₦${limits.minDonation.toLocaleString('en-NG')}`,
        'number.max': `Maximum donation is ₦${limits.maxDonation.toLocaleString('en-NG')}`
    })
})

const referenceSchema = Joi.object({
    reference: Joi.string().trim().pattern(/^[A-Za-z0-9_-]+$/).min(5).max(100).required()
})

exports.validateDonationForm = validate(donateSchema)


exports.validateDonationReference = validate(referenceSchema, 'query')