const Joi = require('joi')
const { validate, fields, limits } = require('./Validate')

const password = Joi.string().min(8).max(64)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
    .messages({
        'string.pattern.base': '{{#label}} must contain an uppercase letter, a lowercase letter and a number'
    })

const otp = fields.digits(limits.otpLength)

const confirm = (ref) => Joi.any().valid(Joi.ref(ref)).required().messages({
    'any.only': 'Confirm password does not match',
    'any.required': 'Confirm password is required'
})

const signUpSchema = Joi.object({
    firstName: fields.text(2, 50).required(),
    lastName: fields.text(2, 50).required(),
    email: fields.email.required(),
    password: password.required(),
    confirmPassword: confirm('password')
})

const verifyEmailSchema = Joi.object({
    email: fields.email.required(),
    otp: otp.required()
})

const loginSchema = Joi.object({
    email: fields.email.required(),
    password: Joi.string().required()
})

const emailOnlySchema = Joi.object({
    email: fields.email.required()
})

const resetPasswordSchema = Joi.object({
    email: fields.email.required(),
    otp: otp.required(),
    newPassword: password.required(),
    confirmPassword: confirm('newPassword')
})

const changePasswordSchema = Joi.object({
    oldPassword: Joi.string().required(),
    newPassword: password.invalid(Joi.ref('oldPassword')).required().messages({
        'any.invalid': 'New password must be different from the old password'
    }),
    confirmPassword: confirm('newPassword')
})

const updateProfileSchema = Joi.object({
    firstName: fields.text(2, 50),
    lastName: fields.text(2, 50),
    email: fields.email
}).min(1)

const loanIdSchema = Joi.object({
    loanId: Joi.string().hex().length(24).required().messages({
        'string.length': 'loanId is not a valid id',
        'string.hex': 'loanId is not a valid id'
    })
})

exports.validateAdminSignUp = validate(signUpSchema)
exports.validateVerifyEmail = validate(verifyEmailSchema)
exports.validateLogin = validate(loginSchema)
exports.validateEmailOnly = validate(emailOnlySchema)   
exports.validateResetPassword = validate(resetPasswordSchema)
exports.validateChangePassword = validate(changePasswordSchema)
exports.validateUpdateProfile = validate(updateProfileSchema)
exports.validateLoanId = validate(loanIdSchema, 'params')