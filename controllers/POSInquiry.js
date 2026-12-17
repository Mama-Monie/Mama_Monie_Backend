const posInquiry = require('../model/POSInquiry');
const { sendPosAdminEmail} = require('../utils/emailTemplate');
const sendEmail = require('../utils/sendEmail');

exports.posApplication = async (req, res) => {
    try {
        const {fullName, email, phoneNumber, location, businessLocation, experience, whyPOS} = req.body
        const data = {
            fullName, 
            email,
            phoneNumber, 
            location, 
            businessLocation,
            experience, 
            whyPOS
        }        

        await posInquiry.create(data);

        const emailContent = {
            name: 'MamaMoni Admin',
            email: process.env.ADMIN_EMAIL,
            subject: `New POS Application`,
            htmlContent: sendPosAdminEmail(data)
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