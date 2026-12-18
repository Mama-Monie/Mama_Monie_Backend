const Admin = require('../model/admin');
const bcrypt = require('bcrypt');
const otp_generator = require('otp-generator')
const sendEmail = require('../utils/emails')
const jwt = require('jsonwebtoken')
const { resendOtpTemplate, signUpTemplate, forgotPasswordTemplate } = require('../utils/emailTemplate');
const Loan = require('../model/loan');
const posInquiry = require('../model/POSInquiry');
const Partner = require('../model/partner');
const Volunteer = require('../model/volunteer');
const Donate = require('../model/donate');
const Course = require('../model/course');


exports.adminSignUp = async(req, res) => {
    try {
        const {firstName, lastName, email, password, confirmPassword} = req.body
        const admin = await Admin.findOne({email: email.toLowerCase()})

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: 'Confirm password Does not match'
            })
        }

        if (admin) {
            return res.status(200).json({
                message: `An Email has been sent to you, Please Check your Inbox`
            })
        }

        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPAssword = await bcrypt.hash(password, saltedRounds)

        const otp = otp_generator.generate(6, {lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false})

        const otpExpiresAt = new Date(Date.now() + 2 * 60 * 1000)

        const data = {
            firstName,
            lastName,
            email: email.toLowerCase(),
            password: hashedPAssword,
            otp,
            otpExpiresAt
        }

        const newAdmin = await Admin.create(data)
        const fullName = newAdmin.firstName + ' ' + newAdmin.lastName

        const emailContent = {
            name: fullName,
            email: newAdmin.email,
            subject: "Verify Your Mama Monie Admin Account",
            htmlContent: signUpTemplate(fullName, otp, otpExpiresAt.toLocaleString())

        }
        await sendEmail(emailContent)

        res.status(200).json({
            message: `An Email has been sent to you, Please Check your Inbox`,
            data: {
                firstName: newAdmin.firstName,
                lastName: newAdmin.lastName,
                email: newAdmin.email,
                otp: newAdmin.otp
            }
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.verifyEmail = async(req, res) => {
    try {
        const {email, otp} = req.body;
        const admin = await Admin.findOne({email: email.toLowerCase()})

        if (!admin) {
            return res.status(404).json({
                message: `An Email has been sent to you, Please Check your Inbox`
            })
        };


        if(admin.otp !== otp || admin.otpExpiresAt < new Date()){
            return res.status(400).json({
                message: 'Invalid or Expired OTP'
            })
        }
         if (admin.isVerified == true) {
            return res.status(400).json({
                message: 'User Already Verified, please proceed to Login'
            })

         }
        admin.isVerified = true;
        admin.status = "Active";
        admin.otp = null


        await admin.save()

        res.status(200).json({
            message: 'Email verified successfully',
        })


    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.login = async(req, res) => {
    try {
        const {email, password} = req.body
        const admin = await Admin.findOne({email:email.toLowerCase()})

        if (!admin) {
           return res.status(400).json({
            message: `An Email has been sent to you, Please Check your Inbox`
        })
        }

        const isPasswordCorrect = await bcrypt.compare(password, admin.password);

        if (isPasswordCorrect == false) {
           return res.status(400).json({
            message: 'Invalid Password'
        })
        }


        if (admin.isVerified == false) {
            return res.status(400).json({
                message: 'Admin email is not verified'
            })
        }

        const token = await jwt.sign({
            id: admin._id, 
            email: admin.email
        }, process.env.JWT_SECRET, {expiresIn: '24hrs'})

        res.status(200).json({
            message: 'Login Successful',
            data: admin,
            token: token
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.forgotPassword = async (req, res)=>{
    try {
        const {email} = req.body
        const admin = await Admin.findOne({email: email.toLowerCase()})
        if(!admin ){
            return res.status(200).json({
                message: `If admin exist, an OTP will been sent, please check your inbox`
            })
        }
        const otp = otp_generator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})
         const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

        const fullName = admin.firstName + ' ' + admin.lastName
        const emailContent = {
            subject: 'Password Reset',
            email,
            name: fullName,
            htmlContent:forgotPasswordTemplate(fullName, otp, otpExpiresAt.toLocaleString())
        }

        admin.otp = otp;
        admin.otpExpiresAt = otpExpiresAt

        await sendEmail(emailContent)
        await admin.save()

        res.status(200).json({
            message: `If admin exist, an OTP will been sent to User with email: ${email}, please check your inbox`
        })
    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}

exports.resendOtp = async (req, res)=>{
    try {
        const {email} = req.body
        const admin = await Admin.findOne({email: email.toLowerCase()})
        if(!admin ){
            return res.status(200).json({
                message: `If admin exist, an OTP will been sent, please check your inbox`
            })
        }
        const otp = otp_generator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})

        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

        const fullName = admin.firstName + ' ' + admin.lastName
        const emailContent = {
            subject: 'Password Reset',
            email,
            name: fullName,
            htmlContent: resendOtpTemplate(fullName, otp, otpExpiresAt.toLocaleString())
        }

        admin.otp = otp;
        admin.otpExpiresAt = otpExpiresAt

        await sendEmail(emailContent)
        await admin.save()

        res.status(200).json({
            message: `If admin exist, an OTP will been sent to User with email: ${email}, please check your inbox`
        })
    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}


exports.resetPassword = async (req, res)=>{
    try {
        const {email, otp, newPassword, confirmPassword} = req.body
        const admin = await Admin.findOne({email: email.toLowerCase()})

        if (!admin){
            return res.status(404).json({
                message: 'User not found'
            })
        }

        if (admin.otp !== otp){
            return res.status(401).json({
                message: 'Invalid OTP'
            })
        }
        if (admin.otp !== otp || admin.otpExpiresAt < new Date()) {
                return res.status(401).json({
                message: 'Invalid or Expired OTP',
                });
            }


        if(newPassword !== confirmPassword){
            return res.status(400).json({
                message: 'Confirm password does not match'
            })
        }

        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds)
        admin.password = hashedPassword
        admin.otp = null

        await admin.save()

        res.status(200).json({
            message: 'Password Reset Successfully'
        })

        
    } catch (error) {
         res.status(500).json({
            message: error.message
        })  
    }
}

exports.retrieveUserProfile = async(req, res) =>{
    try {
        const adminId = req.admin.id
        const admin = await Admin.findById(adminId).select('-password')

        if (!admin){
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({
            message: 'User Profile Retrieved Successfully',
            data: admin
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        }) 
    }
}

exports.updateUser = async(req, res) => {
    try {
        const adminId = req.admin.id
        const {firstName, lastName, email} = req.body
        const admin = await Admin.findById(adminId)
        const file = req.file

        if (!admin){
            return res.status(404).json({
                message: 'Adminr not found'
            })
        }

        const data = {
            firstName,
            lastName,
            email,
        }

        const updatedAdmin = await Admin.findByIdAndUpdate(adminId, data, {new: true}).select('-password');

        res.status(200).json({
            message: `Admin Profile Updated Successfully`,
            data: updatedAdmin
        })

    } catch (error) {
       res.status(500).json({
            message: error.message
        }) 
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const adminId = req.admin.id;
        const admin = await Admin.findById(adminId);

        if (!admin) {
            return res.status(404).json({
                message: 'Admin not found'
            });
        }

        if (admin.profilePicture && admin.profilePicture.imageId) {
            await cloudinary.uploader.destroy(admin.profilePicture.imageId);
        }

        await Admin.findByIdAndDelete(adminId);

        return res.status(200).json({
            message: 'Admin deleted successfully'
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

exports.changePassword = async(req, res) => {
    try {
        const {id} = req.admin;
        const {oldPassword, newPassword, confirmPassword} = req.body
        const admin = await Admin.findById(id)

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: 'Password Does not Match'
            })
        }

        const verifyPassword = await bcrypt.compare(oldPassword, admin.password) 
        if (!verifyPassword) {
            return res.status(400).json({
                message: 'Incorrect Password'
            })
        }

        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds)
        admin.password = hashedPassword

        await admin.save()

        res.status(200).json({
            message: 'Password Successfully Changed'
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


exports.disburseLoan = async (req, res) => {
  try {
    const { loanId } = req.params;

    const loan = await Loans.findById(loanId);
    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    if (loan.status === 'disbursed' || loan.status === 'repaid') {
      return res.status(400).json({ message: 'Loan has already been disbursed' });
    }

    const ref = otp_generator.generate(8, { specialChars: false, upperCaseAlphabets: false });
    const reference = `Mama-Monie-DISB-${ref}`;

    const payoutData = {
      reference,
      destination: {
        type: 'bank_account',
        amount: loan.borrowAmount,
        currency: 'NGN',
        narration: `MamaMoni Loan - ${loan.fullName}`,
        bank_account: {
          bank: loan.bankCode,
          account: loan.accountNumber, number
        },
        customer: {
          name: loan.fullName,
          email: loan.email,
        },
      },
      redirect_url: process.env.KORA_REDIRECT_URL,
      notification_url : process.env.KORA_NOTIFICATION_URL
    };

    const response = await axios.post(
      '/merchant/api/v1/transactions/disburse',
      payoutData,
      {
        headers: {
          Authorization: `Bearer ${process.env.KORA_SECRET}`,
        },
      }
    );

    loan.status = 'pending';
    loan.reference = reference;
    await loan.save();

    return res.status(200).json({
      message: 'Loan disbursement initiated successfully',
      data: response.data.data,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};


exports.loanWebhook = async (req, res) => {
    try {
        const { event, data } = req.body;

        const loan = await Loan.findOne({ reference: data.reference })
        if (!donate) {
                return res.status(404).json({
                    message: 'Loan not found'
                })
            };

        if (event == 'charge.success' && loan.status !== 'disbursed') {
            loan.status = 'disbursed';

            const emailContent = {
                name: 'MamaMoni Admin',
                email: process.env.ADMIN_EMAIL,
                subject: `Your Loan has been approved and disbursed, ₦${loan.amount.toLocaleString('en-NG')} to ${loan.fullName}`,
                htmlContent: sendLoanAdminEmail(loan),
            };

            await sendEmail(emailContent);

            await loan.save();

            return res.status(200).json({
                message: 'Loan Disbursed successful'
            })

        }

        if (event == 'charge.failed') {
            loan.status = 'rejected'
            await loan.save();
            return res.status(200).json({
                message: 'Loan disbursement failed'
            })
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


exports.getAllLoans = async (req, res) => {
    try {
        const loans = await Loan.find().sort({ createdAt: -1 });
        return res.status(200).json({
            message: 'All loans retrieved successfully',
            count: loans.length,
            data: loans
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getAllPosInquiries = async (req, res) => {
    try {
        const posApplications = await posInquiry.find().sort({ createdAt: -1 });
        return res.status(200).json({
            message: 'All POS applications retrieved successfully',
            count: posApplications.length,
            data: posApplications
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getAllPartners = async (req, res) => {
    try {
        const partners = await Partner.find().sort({ createdAt: -1 });
        return res.status(200).json({
            message: 'All partner applications retrieved successfully',
            count: partners.length,
            data: partners
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getAllVolunteers = async (req, res) => {
    try {
        const volunteers = await Volunteer.find().sort({ createdAt: -1 });
        return res.status(200).json({
            message: 'All volunteer applications retrieved successfully',
            count: volunteers.length,
            data: volunteers
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getAllDonations = async (req, res) => {
    try {
        const donations = await Donate.find().sort({ createdAt: -1 });
        return res.status(200).json({
            message: 'All donations retrieved successfully',
            count: donations.length,
            data: donations
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });
        return res.status(200).json({
            message: 'All course applications retrieved successfully',
            count: courses.length,
            data: courses
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
