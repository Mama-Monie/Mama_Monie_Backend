const Joi = require('joi')


exports.limits = {
    minDonation: Number(process.env.MIN_DONATION_AMOUNT) || 100,
    maxDonation: Number(process.env.MAX_DONATION_AMOUNT) || 10000000,
    minLoan: Number(process.env.MIN_LOAN_AMOUNT) || 10000,
    maxLoan: Number(process.env.MAX_LOAN_AMOUNT) || 500000,
    otpLength: 6 
}

const NIGERIAN_PHONE = /^(?:\+234|234|0)[789][01]\d{8}$/
const PERSON_NAME = /^[\p{L}][\p{L}\s'.-]*$/u


exports.fields = {
    name: Joi.string().trim().min(3).max(100).pattern(PERSON_NAME).messages({
        'string.pattern.base': '{{#label}} can only contain letters, spaces, hyphens, apostrophes and full stops'
    }),

    email: Joi.string().trim().lowercase().max(254).email({ tlds: { allow: false } }),

   
    phone: Joi.string().trim().replace(/[\s-]/g, '').pattern(NIGERIAN_PHONE).messages({
        'string.pattern.base': '{{#label}} must be a valid Nigerian phone number'
    }),

    text: (min = 2, max = 150) => Joi.string().trim().min(min).max(max),

    digits: (length) => Joi.string().trim().pattern(new RegExp(`^\\d{${length}}$`)).messages({
        'string.pattern.base': `{{#label}} must be exactly ${length} digits`
    })
}


exports.validate = (schema, source = 'body') => {
    return (req, res, next) => {
        try {
            const { error, value } = schema.validate(req[source] ?? {}, {
                abortEarly: false,
                stripUnknown: true,
                convert: true,
                errors: { wrap: { label: false } }
            })

            if (error) {
                const errors = error.details.map((detail) => detail.message)
                return res.status(400).json({
                    message: errors[0],
                    errors
                })
            }

            
            if (source !== 'query') {
                req[source] = value
            }

            next()
        } catch (error) {
            res.status(500).json({
                error: error.message
            })
        }
    }
}