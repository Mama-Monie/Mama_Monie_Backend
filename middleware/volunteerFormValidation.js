const Joi = require('joi')
const Volunteers = require('../model/volunteer')
const { validate, fields } = require('./Validate')

const programOptions = Volunteers.schema.path('program').enumValues
const experienceOptions = Volunteers.schema.path('volunteerExperience').enumValues

const volunteerSchema = Joi.object({
    fullName: fields.name.required(),
    email: fields.email.required(),
    phoneNumber: fields.phone.required(),
    program: Joi.string().trim().valid(...programOptions).required(),
    volunteerExperience: Joi.string().trim().lowercase().valid(...experienceOptions).required(),
    experienceOrSkills: fields.text(3, 1000).required(),
    interest: fields.text(3, 1000).required(),
    available: fields.text(2, 150).required()
})

exports.validateVolunteerForm = validate(volunteerSchema)
