const Course = require('../model/course');
const { sendCourseAdminEmail } = require('../utils/emailTemplate');
const sendEmail = require('../utils/emails.js');

exports.courseApplication = async (req, res) => {
    try {
        const {fullName, email, phone, course, reasonForCourse, similarCourse, confirmIformation} = req.body
        const data = {
            fullName, 
            email,
            phone, 
            course, 
            reasonForCourse, 
            similarCourse, 
            confirmIformation
        }        

        await Course.create(data);

        const emailContent = {
            name: 'MamaMoni Admin',
            email: process.env.ADMIN_EMAIL,
            subject: `New Course Application`,
            htmlContent: sendCourseAdminEmail(data)
        };
        await sendEmail(emailContent);

        res.status(201).json({
            message: 'Course Application Submitted Successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}