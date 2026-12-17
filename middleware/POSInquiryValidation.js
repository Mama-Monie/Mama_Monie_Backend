const Joi = require('joi')
const { validate, fields } = require('./Validate')

const posInquirySchema = Joi.object({
    fullName: fields.name.required(),
    email: fields.email.required(),
    phoneNumber: fields.phone.required(),
    location: fields.text(2, 150).required(),
    businessLocation: fields.text(2, 150).required(),
    experience: Joi.number().integer().min(0).max(60).required(),
    whyPOS: fields.text(10, 1000).required()
})

exports.validatePosForm = validate(posInquirySchema)