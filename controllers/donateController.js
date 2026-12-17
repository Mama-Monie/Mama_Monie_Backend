const axios = require('axios');
const otp_generator = require('otp-generator');
const Donate = require('../model/donate');
const { sendDonateAdminEmail } = require('../utils/emailTemplate');
const sendEmail = require('../utils/emails.js');

exports.initializeDonation = async (req, res) => {
  try {
    let { fullName, email, frequency, anonymousDonation, amount } = req.body;

    if (!fullName || fullName.trim() === '') {
      fullName = 'Anonymous Donor';
    }

    const ref = otp_generator.generate(8, { specialChars: false, upperCaseAlphabets: false });
    const reference = `Mama-Monie-${ref}`;

    let koraCustomerName = fullName
    if (anonymousDonation) {
        koraCustomerName = 'Anonymous Donation'
    }
    const paymentData = {
      customer: {
        name: koraCustomerName,
        email,
      },
      currency: 'NGN',
      reference,
      amount,
      redirect_url: 'https://www.google.com',
    };

    const response = await axios.post(
      'https://api.korapay.com/merchant/api/v1/charges/initialize',
      paymentData,
      {
        headers: {
          Authorization: `Bearer ${process.env.KORA_SECRET}`,
        },
      }
    );

    const newDonation = await Donate.create({
      fullName,
      email,
      frequency,
      anonymousDonation,
      amount: amount,
      reference
    });

    return res.status(201).json({
      message: 'Donation Initialized',
      data: {
        reference: response.data.data.reference,
        checkout_url: response.data.data.checkout_url,
        donationId: newDonation._id,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

exports.donationWebhook = async (req, res) => {
    try {
        const { event, data } = req.body;

        const donate = await Donate.findOne({ reference: data.reference })
        if (!donate) {
                return res.status(404).json({
                    message: 'Donation not found'
                })
            };

        if (event == 'charge.success' && donate.status !== 'completed') {
            donate.status = 'completed';

            const emailContent = {
                name: 'MamaMoni Admin',
                email: process.env.ADMIN_EMAIL,
                subject: `New Donation Confirmed: ₦${donate.amount.toLocaleString('en-NG')} from ${donate.fullName}`,
                htmlContent: sendDonateAdminEmail(donate),
            };

            await sendEmail(emailContent);

            await donate.save();

            return res.status(200).json({
                message: 'Donation successful'
            })

        }

        if (event == 'charge.failed') {
            donate.status = 'failed'
            await donate.save();
            return res.status(200).json({
                message: 'Donation failed'
            })
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.verifyDonation = async (req, res) => {
    try {
        const { reference } = req.query;
        const response = await axios.get(`https://api.korapay.com/merchant/api/v1/charges/${reference}`, {
            headers: {
                Authorization: `Bearer ${process.env.KORA_SECRET}`
            }
        })
        console.log(response.data.data)
        if (response.data?.data?.status == 'success' && response.data?.status == true) {
            const donate = await Donate.findOne({ reference });
            if (!donate) {
                return res.status(404).json({
                    message: 'Donation not found'
                })
            };

            if (donate.status === 'completed') {
                return res.status(200).json({
                    message: 'Donation already completed'
                })
            }

            donate.status = 'completed';

            const emailContent = {
                name: 'MamaMoni Admin',
                email: process.env.ADMIN_EMAIL,
                subject: `New Donation Confirmed: ₦${donate.amount.toLocaleString('en-NG')} from ${donate.fullName}`,
                htmlContent: sendDonateAdminEmail(donate),
            };

            await sendEmail(emailContent);

            await donate.save();
            return res.status(200).json({
                message: 'Donation Verified Successfully',
                data: donate
            })
        }

        if (response.data?.status == true && response.data?.data?.status == 'processing') {
            return res.status(200).json({
                message: 'Donation is still processing'
            })
        } else {
            return res.status(200).json({
                message: 'Donation Verification Failed'
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}