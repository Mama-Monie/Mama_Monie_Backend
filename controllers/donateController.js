const axios = require('axios');
const otp_generator = require('otp-generator');
const Donate = require('../model/donate');

exports.initializeDonation = async (req, res) => {
  try {
    let { fullName, email, frequency, anonymousDonation, amount } = req.body;

    if (!fullName || fullName.trim() === '') {
      fullName = 'Anonymous Donor';
    }

    const ref = otp_generator.generate(8, { specialChars: false, upperCaseAlphabets: false });
    const reference = `Mama-Monie-${ref}`;

    const koraCustomerName = 'Anonymous Donation' || fullName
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
      amount: Number(amount),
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
    console.error('Kora Error:', error.response?.data || error.message);
    return res.status(error.response?.status || 500).json({
      error: error.response?.data?.message || error.message,
    });
  }
};


