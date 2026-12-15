    const mongoose = require('mongoose')


    const courseSchema = new mongoose.Schema({

        fullName : {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        phone : {
            type: String,
            required: true
        },
        course : {
            type: String,
            enum: ['Financial Literacy', 'Digital Skills', 'Business Development'],
            required: true
        },
        reasonForCourse: {
            type: String,
            required: true
        },
        similarCourse: {
            type: String,
            enum: ['yes', 'no'],
            required: true
        },
        confirmInformation: {
            type: Boolean,
            default: false,
            required: true
        },

    }, {
        timestamps: true
    })

    const Course = mongoose.model('Course', courseSchema);

    module.exports = Course