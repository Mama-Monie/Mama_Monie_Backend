const Loan = require('../model/loan')
const axios = require('axios');

exports.getNigerianBanks = async (req, res) => {
  try {

    const response = await axios.get(
      'https://korapay.com/merchant/api/v1/misc/banks?countryCode=NG',
      {
        headers: {
          Authorization: `Bearer ${process.env.KORA_SECRET}`,
        },
      }
    );


    return res.status(200).json({
      message: 'Banks fetched successfully',
      data: response.data.data,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}; 

exports.resolveBankAccount = async (req, res) => {
  try {
    const { bankCode, accountNumber } = req.body;

    const response = await axios.post(
      'https://korapay.com/merchant/api/v1/misc/banks/resolve',
      {
        bank: bankCode,
        account: accountNumber,
        currency: 'NGN'
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.KORA_SECRET}`,
        },
      }
    );

    return res.status(200).json({
      message: 'Account resolved successfully',
      data: response.data.data, 
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
