const Partner = require('../model/partner');
const { sendPartnershipAdminEmail } = require('../utils/emailTemplate');
const sendEmail = require('../utils/emails');

exports.partnerApplication = async (req, res) => {
    try {
        const {companyName, email, phoneNumber, contactEmail, partnerType, partnershipProposal, confirmIformation} = req.body
        const data = {
            companyName,
            email,
            phoneNumber, 
            contactEmail, 
            partnerType,
            partnershipProposal, 
            confirmIformation
        }        

        await Partner.create(data);

        const emailContent = {
            name: 'MamaMoni Admin',
            email: process.env.ADMIN_EMAIL,
            subject: `New Partner Application`,
            htmlContent: sendPartnershipAdminEmail(data)
        };
        await sendEmail(emailContent);

        res.status(201).json({
            message: 'Partner Application Submitted Successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}