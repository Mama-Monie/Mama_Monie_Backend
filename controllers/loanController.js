const Loans = require('../model/loan');
const { sendLoanAdminEmail } = require('../utils/emailTemplate');
const axios = require('axios')
const sendEmail = require('../utils/sendEmail');
const otp_generator = require('otp-generator');
const LoanRepayment = require('../model/loanRepayment');

exports.loanApplication = async (req, res) => {
    try {
        const {fullName, email, businessName, businessType, businessStatus, borrowAmount, loanReason, bvn, nin, bankName, bankCode, accountNumber, paymentDate, repaymentAgreement} = req.body
        const splittedName = fullName.trim().split(' ')
        if (splittedName.length < 2) {
            return res.status(400).json({
            message: 'Please enter both your first and last name',
             });
         }

        const response = await axios.get(
              'https://korapay.com/merchant/api/v1/misc/banks?countryCode=NG',
              {
                headers: {
                  Authorization: `Bearer ${process.env.KORA_SECRET}`,
                },
              }
            );
        const nameResponse = await axios.post(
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

        const resolvedAccountName = nameResponse.data?.data?.name;

        const bvnData = {
            id: bvn,
            verification_consent: true,
            validation: {
                first_name: splittedName[0],
                last_name: splittedName[1]
            }
        }

        const bvnResponse =  await axios.post(
            'https://api.korapay.com/merchant/api/v1/identities/ng/bvn', bvnData, {
                headers: {
                    Authorization: `Bearer ${process.env.KORA_SECRET}`,
                },
            }
        )
        console.log(bvnResponse.data?.data);

        if (!bvnResponse.data?.status) {
          return res.status(400).json({
            message: 'BVN verification failed',
          });
        }

        const { first_name, last_name } = bvnResponse.data?.data?.validation;

        if (!first_name?.match || !last_name?.match) {
          return res.status(400).json({
            message: 'Name Does Not Match',
          });
        }

        if (bvnResponse.data?.data?.nin && bvnResponse.data?.data?.nin !== nin) {
          return res.status(400).json({
            message: 'NIN Does Not Match',
          });
        }
        
         const data = {
            fullName,
            email,
            businessName,
            businessType,
            businessStatus,
            borrowAmount,
            loanReason,
            bvn,
            nin,
            bankName: response.data?.data[0]?.bank,
            bankCode: response.data?.data[0]?.code,
            accountNumber,
            accountName: resolvedAccountName,
            paymentDate,
            repaymentAgreement
        }
        await Loans.create(data);

        const emailContent = {
            name: 'MamaMoni Admin',
            email: process.env.ADMIN_EMAIL,
            subject: `New Loan Application`,
            htmlContent: sendLoanAdminEmail(data)
        };
        await sendEmail(emailContent);

        res.status(201).json({
            message: 'Loan Application Submitted Successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.initializeRepayment = async (req, res) => {
  try {
    const { email } = req.body;

    const loan = await Loans.findOne({ email: email.toLowerCase() }).sort({ createdAt: -1 });

    if (!loan) {
      return res.status(404).json({
        message: 'No active loan found for this email address',
      });
    }

    const amountToRepay = loan.borrowAmount;

    const ref = otp_generator.generate(8, { specialChars: false, upperCaseAlphabets: false });
    const reference = `Mama-Monie-REP-${ref}`;

    const paymentData = {
      customer: {
        name: loan.fullName,
        email: loan.email,
      },
      currency: 'NGN',
      reference,
      amount: amountToRepay,
      redirect_url: process.env.KORA_REDIRECT_URL,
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

    const newRepayment = await LoanRepayment.create({
      loanId: loan._id,
      email: loan.email,
      amount: amountToRepay,
      reference,
    });

    return res.status(201).json({
      message: 'Loan Repayment Initialized',
      data: {
        reference: response.data.data.reference,
        checkout_url: response.data.data.checkout_url,
        repaymentId: newRepayment._id,
        amount: amountToRepay,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

exports.paymentWebhook = async (req, res) => {
    try {
        const { event, data } = req.body;

        const payment = await LoanRepayment.findOne({ reference: data.reference })
        if (!payment) return res.status(404).json({ 
            message: 'Payment not found' 
        });
        const loan = await Loans.findById(payment.loanId)

        if (event == 'charge.success' && payment.status !== 'completed') {
            payment.status = 'completed';
            loan.status = 'repaid'
            
            await payment.save();
            await loan.save();
            return res.status(200).json({
                message: 'Payment successful'
            })
        }

        if (event == 'charge.failed') {
            payment.status = 'failed'
            await payment.save();
            return res.status(200).json({
                message: 'Payment failed'
            })
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
