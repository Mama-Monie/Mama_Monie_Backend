const Joi = require('joi')
const Course = require('../model/course')
const { validate, fields } = require('./Validate')


const courseOptions = Course.schema.path('course').enumValues
const similarCourseOptions = Course.schema.path('similarCourse').enumValues

const courseSchema = Joi.object({
    fullName: fields.name.required(),
    email: fields.email.required(),
    phone: fields.phone.required(),
    course: Joi.string().trim().valid(...courseOptions).required(),
    reasonForCourse: fields.text(10, 1000).required(),
    similarCourse: Joi.string().trim().lowercase().valid(...similarCourseOptions).required(),
    confirmInformation: Joi.boolean().valid(true).required().messages({
        'any.only': 'You must confirm that the information provided is correct',
        'any.required': 'You must confirm that the information provided is correct'
    })
})

exports.validateCourseForm = validate(courseSchema)