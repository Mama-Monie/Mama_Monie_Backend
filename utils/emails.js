const {BrevoClient} = require('@getbrevo/brevo')

const client = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY
})


const sendEmail = async (content) => {
    try {
        const response = await client.transactionalEmails.sendTransacEmail({
            sender: {
                name: 'Mama Monie Foundation',
                email: process.env.BREVO_EMAIL
            },
            to: [{
                name: content.name,
                email: content.email
            }],
            subject: content.subject,
            htmlContent: content.htmlContent
        })
        console.log('Email Sent Successfully', response.messageId);
        
    } catch (error) {
        console.log('Failed to send email: ', error.message || error );
        
    }
}

module.exports = sendEmail