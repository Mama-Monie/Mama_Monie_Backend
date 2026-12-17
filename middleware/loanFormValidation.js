const Joi = require('joi')
const Loans = require('../model/loan')
const { validate, fields, limits } = require('./Validate')

const businessStatusOptions = Loans.schema.path('businessStatus').enumValues

const loanSchema = Joi.object({
    
    fullName: fields.name.required().custom((value, helpers) => {
        if (value.split(/\s+/).length < 2) {
            return helpers.message('Please enter both your first and last name')
        }
        return value
    }),
    email: fields.email.required(),
    businessName: fields.text(2, 150).required(),
    businessType: fields.text(2, 100).required(),
    businessStatus: Joi.string().trim().valid(...businessStatusOptions).required(),
    borrowAmount: Joi.number().integer().min(limits.minLoan).max(limits.maxLoan).required().messages({
        'number.min': `Minimum loan amount is ₦${limits.minLoan.toLocaleString('en-NG')}`,
        'number.max': `Maximum loan amount is ₦${limits.maxLoan.toLocaleString('en-NG')}`
    }),
    loanReason: fields.text(10, 1000).required(),
  
    bvn: fields.digits(11).required(),
    nin: fields.digits(11).required(),
    bankName: fields.text(2, 100).required(),
    bankCode: Joi.string().trim().alphanum().min(2).max(10).required(),
    accountNumber: fields.digits(10).required(),
    accountName: fields.name.required(),
    paymentDate: Joi.date().iso().greater('now').required().messages({
        'date.greater': 'paymentDate must be a future date'
    }),
    repaymentAgreement: Joi.boolean().valid(true).required().messages({
        'any.only': 'You must agree to the repayment terms',
        'any.required': 'You must agree to the repayment terms'
    }),
    verification_consent: Joi.boolean().valid(true).required().messages({
        'any.only': 'You must consent to identity verification',
        'any.required': 'You must consent to identity verification'
    })
})

const repaymentSchema = Joi.object({
    email: fields.email.required()
})

const resolveAccountSchema = Joi.object({
    bankCode: Joi.string().trim().alphanum().min(2).max(10).required(),
    accountNumber: fields.digits(10).required()
})

exports.validateLoanForm = validate(loanSchema)
exports.validateRepaymentForm = validate(repaymentSchema)


exports.validateResolveAccount = validate(resolveAccountSchema)