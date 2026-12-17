const Joi = require('joi')
const { validate, fields } = require('./Validate')

const partnerSchema = Joi.object({
    companyName: fields.text(2, 150).required(),
    email: fields.email.required(),
    contactEmail: fields.email.required(),
    phoneNumber: fields.phone.required(),
    partnerType: fields.text(2, 100).required(),
    partnershipProposal: fields.text(20, 2000).required()
})

exports.validatePartnerForm = validate(partnerSchema)