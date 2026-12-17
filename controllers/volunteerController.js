const Volunteer = require('../model/volunteer');
const { sendVolunteerAdminEmail} = require('../utils/emailTemplate');
const sendEmail = require('../utils/sendEmail');

exports.volunteerApplication = async (req, res) => {
    try {
        const {fullName, email, phoneNumber, program, experienceOrSkills, interest, volunteerEexperience, available} = req.body
        const data = {
            fullName,
            email,
            phoneNumber,
            program,
            experienceOrSkills,
            volunteerEexperience, 
            interest,
            available
        }

        await Volunteer.create(data);

        const emailContent = {
            name: 'MamaMoni Admin',
            email: process.env.ADMIN_EMAIL,
            subject: `New Volunteer Application`,
            htmlContent: sendVolunteerAdminEmail(data)
        };
        await sendEmail(emailContent);

        res.status(201).json({
            message: 'POS Application Submitted Successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}