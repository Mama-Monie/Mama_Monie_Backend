exports.sendDonateAdminEmail = (donateData) => {
  const displayName = donateData.anonymousDonation
    ? `${donateData.fullName} (Requested Anonymous Display)`
    : donateData.fullName;

  const formattedAmount = Number(donateData.amount).toLocaleString('en-NG');

  const submittedDate = new Date(donateData.createdAt || Date.now()).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Donation Received - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-size: 12px; font-weight: 800; padding: 5px 12px; border-radius: 999px;">New Donation</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">Donation Received via Kora</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Great news! <strong style="color: #1A2421;">${donateData.fullName}</strong> just submitted a contribution to empower women entrepreneurs on MamaMoni.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #0A4D3C; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td align="center" style="padding: 24px;">
                    <span style="font-size: 12px; color: #A7D7C5; text-transform: uppercase; letter-spacing: 1px; font-weight: 700;">Contribution Amount</span><br>
                    <span style="font-size: 32px; color: #F5A623; font-weight: 800;">₦${formattedAmount}</span><br>
                    <span style="font-size: 13px; color: #FFFFFF; font-weight: 500;">${donateData.frequency} Donation</span>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse; margin-bottom: 28px;">
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Donor Name</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${displayName}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Donor Email</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #0A4D3C;">${donateData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Frequency</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 700; color: #0A4D3C;">${donateData.frequency}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Anonymous Publicly?</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${donateData.anonymousDonation ? 'Yes' : 'No'}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; font-size: 14px; color: #6B7774;">Date Submitted</td>
                  <td align="right" style="padding: 11px 0; font-size: 14px; font-weight: 600; color: #1A2421;">${submittedDate}</td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="mailto:${donateData.email}?subject=Thank%20You%20for%20Supporting%20MamaMoni" style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-size: 15px; font-weight: 800; text-decoration: none; padding: 14px 32px; border-radius: 10px;">Send Thank-You Note</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Finance Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

exports.sendLoanAdminEmail = (loanData) => {
  const formattedAmount = Number(loanData.borrowAmount).toLocaleString('en-NG');

  const formattedPaymentDate = new Date(loanData.paymentDate).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const submittedDate = new Date(loanData.createdAt || Date.now()).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  // Mask BVN & NIN so sensitive 11-digit IDs aren't exposed in plain text over email
  const maskedBvn = loanData.bvn ? `*******${String(loanData.bvn).slice(-4)}` : 'Provided';
  const maskedNin = loanData.nin ? `*******${String(loanData.nin).slice(-4)}` : 'Provided';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Loan Application - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: rgba(245, 166, 35, 0.2); border: 1px solid #F5A623; color: #F5A623; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;">Loan Application</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">New Microloan Application</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello Loan Review Team, <strong style="color: #1A2421;">${loanData.fullName}</strong> has submitted a new microloan request for <strong style="color: #0A4D3C;">${loanData.businessName}</strong>. Review her application details below.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3; border: 1px solid #EAE5D9; border-radius: 10px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Amount Requested</span><br>
                    <span style="font-size: 24px; color: #0A4D3C; font-weight: 800;">₦${formattedAmount}</span>
                  </td>
                  <td align="right" style="padding: 16px 20px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Target Repayment Date</span><br>
                    <span style="font-size: 15px; color: #1A2421; font-weight: 700;">${formattedPaymentDate}</span>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Applicant Name</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${loanData.fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Email Address</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #0A4D3C;">${loanData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Business Name &amp; Type</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${loanData.businessName} (${loanData.businessType})</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Business Stage</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${loanData.businessStatus}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Bank &amp; Account Number</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${loanData.bankName} • ${loanData.accountNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Account Name</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${loanData.accountName}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">BVN / NIN (Masked)</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 13px; font-weight: 700; color: #0A4D3C;">BVN: ${maskedBvn} &bull; NIN: ${maskedNin}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; font-size: 14px; color: #6B7774;">Date Submitted</td>
                  <td align="right" style="padding: 11px 0; font-size: 14px; font-weight: 600; color: #1A2421;">${submittedDate}</td>
                </tr>
              </table>

              <div style="background-color: #FAF8F3; border-radius: 10px; padding: 14px 18px; margin-bottom: 24px;">
                <span style="font-size: 12px; font-weight: 700; color: #6B7774; text-transform: uppercase;">Purpose of Loan</span>
                <p style="margin: 6px 0 0 0; font-size: 14px; line-height: 22px; color: #1A2421;">${loanData.loanReason}</p>
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 20px;">
                <tr>
                  <td align="center">
                    <a href="mailto:${loanData.email}?subject=MamaMoni%20Microloan%20Application%20Update" style="display: inline-block; background-color: #0A4D3C; color: #FFFFFF; font-size: 15px; font-weight: 700; text-decoration: none; padding: 14px 32px; border-radius: 10px;">Contact Applicant</a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 12px; line-height: 18px; color: #6B7774; background-color: #FFF9EB; border-left: 3px solid #F5A623; padding: 10px 14px; border-radius: 6px;">
                <strong>Security Notice:</strong> Full 11-digit BVN and NIN values are stored securely in the database and masked in email notifications for NDPR compliance.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Loan Operations Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};


exports.sendCourseAdminEmail = (courseData) => {
  const submittedDate = new Date(courseData.createdAt || Date.now()).toLocaleString()

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Course Registration - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: rgba(245, 166, 35, 0.2); border: 1px solid #F5A623; color: #F5A623; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;">Course Enrollment</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">New Training Program Registration</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello Training &amp; Programs Team, <strong style="color: #1A2421;">${courseData.fullName}</strong> has registered for an upcoming MamaMoni empowerment course.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3; border-left: 4px solid #F5A623; border-radius: 8px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 14px 18px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Selected Course</span><br>
                    <span style="font-size: 18px; color: #0A4D3C; font-weight: 700;">${courseData.course}</span>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Applicant Name</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${courseData.fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Phone / WhatsApp</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${courseData.phone}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Email Address</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #0A4D3C;">${courseData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Taken Similar Course Before?</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 700; color: #1A2421; text-transform: capitalize;">${courseData.similarCourse}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; font-size: 14px; color: #6B7774;">Date Submitted</td>
                  <td align="right" style="padding: 11px 0; font-size: 14px; font-weight: 600; color: #1A2421;">${submittedDate}</td>
                </tr>
              </table>

              <div style="background-color: #FAF8F3; border-radius: 10px; padding: 14px 18px; margin-bottom: 28px;">
                <span style="font-size: 12px; font-weight: 700; color: #6B7774; text-transform: uppercase;">Reason for Applying</span>
                <p style="margin: 6px 0 0 0; font-size: 14px; line-height: 22px; color: #1A2421;">${courseData.reasonForCourse}</p>
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="mailto:${courseData.email}?subject=MamaMoni%20${encodeURIComponent(courseData.course)}%20Enrollment" style="display: inline-block; background-color: #0A4D3C; color: #FFFFFF; font-size: 15px; font-weight: 700; text-decoration: none; padding: 14px 32px; border-radius: 10px;">Send Cohort Details</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Programs Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};


exports.sendPartnershipAdminEmail = (partnerData) => {
  const submittedDate = new Date(partnerData.createdAt || Date.now()).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  // Fallback to primary email if contactEmail is identical or omitted
  const replyEmail = partnerData.contactEmail || partnerData.email;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Partnership Inquiry - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-size: 12px; font-weight: 800; padding: 5px 12px; border-radius: 999px;">Partnership Inquiry</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">New Strategic Partnership Inquiry</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello Leadership &amp; Partnerships Team, <strong style="color: #0A4D3C;">${partnerData.companyName}</strong> has submitted a new <strong style="color: #1A2421;">${partnerData.partnerType}</strong> partnership inquiry.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3; border-left: 4px solid #F5A623; border-radius: 8px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 14px 18px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Partnership Category</span><br>
                    <span style="font-size: 17px; color: #0A4D3C; font-weight: 700;">${partnerData.partnerType}</span>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Organization / Company</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 700; color: #0A4D3C;">${partnerData.companyName}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Official Company Email</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${partnerData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Contact Person Email</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #0A4D3C;">${partnerData.contactEmail}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Phone Number</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${partnerData.phoneNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; font-size: 14px; color: #6B7774;">Date Submitted</td>
                  <td align="right" style="padding: 11px 0; font-size: 14px; font-weight: 600; color: #1A2421;">${submittedDate}</td>
                </tr>
              </table>

              <div style="background-color: #FAF8F3; border-left: 4px solid #0A4D3C; border-radius: 8px; padding: 14px 18px; margin-bottom: 28px;">
                <span style="font-size: 12px; font-weight: 700; color: #6B7774; text-transform: uppercase;">Partnership Proposal</span>
                <p style="margin: 6px 0 0 0; font-size: 14px; line-height: 22px; color: #1A2421;">${partnerData.partnershipProposal}</p>
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="mailto:${replyEmail}?subject=MamaMoni%20Partnership%20Follow-Up%20-%20${encodeURIComponent(partnerData.companyName)}" style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-size: 15px; font-weight: 800; text-decoration: none; padding: 14px 32px; border-radius: 10px;">Reply to Partner</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Partnerships Desk</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

exports.sendPosAdminEmail = (posData) => {
  const submittedDate = new Date(posData.createdAt || Date.now()).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const experienceText =
    Number(posData.experience) === 1
      ? '1 Year'
      : `${posData.experience} Years`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New POS Agent Application - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: rgba(245, 166, 35, 0.2); border: 1px solid #F5A623; color: #F5A623; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;">POS Agent Signup</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">New MamaMoni POS Agent Request</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello Agency Operations Team, <strong style="color: #1A2421;">${posData.fullName}</strong> has applied to become a MamaMoni POS Agent in <strong style="color: #0A4D3C;">${posData.businessLocation}</strong>.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3; border: 1px solid #EAE5D9; border-radius: 10px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 14px 18px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Proposed POS Shop Location</span><br>
                    <span style="font-size: 16px; color: #0A4D3C; font-weight: 700;">${posData.businessLocation}</span>
                  </td>
                  <td align="right" style="padding: 14px 18px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Business Experience</span><br>
                    <span style="font-size: 16px; color: #1A2421; font-weight: 700;">${experienceText}</span>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Applicant Name</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${posData.fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Phone / WhatsApp</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${posData.phoneNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Email Address</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #0A4D3C;">${posData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Residential Location</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${posData.location}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; font-size: 14px; color: #6B7774;">Date Submitted</td>
                  <td align="right" style="padding: 11px 0; font-size: 14px; font-weight: 600; color: #1A2421;">${submittedDate}</td>
                </tr>
              </table>

              <div style="background-color: #FAF8F3; border-radius: 10px; padding: 14px 18px; margin-bottom: 28px;">
                <span style="font-size: 12px; font-weight: 700; color: #6B7774; text-transform: uppercase;">Why She Wants to Become a POS Agent</span>
                <p style="margin: 6px 0 0 0; font-size: 14px; line-height: 22px; color: #1A2421;">${posData.whyPOS}</p>
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="mailto:${posData.email}?subject=MamaMoni%20POS%20Agent%20Onboarding" style="display: inline-block; background-color: #0A4D3C; color: #FFFFFF; font-size: 15px; font-weight: 700; text-decoration: none; padding: 14px 32px; border-radius: 10px;">Contact POS Applicant</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Agency Operations Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

exports.sendVolunteerAdminEmail = (volunteerData) => {
  const submittedDate = new Date(volunteerData.createdAt || Date.now()).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Volunteer Application - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: rgba(245, 166, 35, 0.2); border: 1px solid #F5A623; color: #F5A623; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;">Volunteer Signup</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">New Community Volunteer Application</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello Community &amp; Programs Team, <strong style="color: #1A2421;">${volunteerData.fullName}</strong> has applied to volunteer with MamaMoni's <strong style="color: #0A4D3C;">${volunteerData.program}</strong> initiative.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3; border-left: 4px solid #F5A623; border-radius: 8px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 14px 18px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Preferred Program</span><br>
                    <span style="font-size: 17px; color: #0A4D3C; font-weight: 700;">${volunteerData.program}</span>
                  </td>
                  <td align="right" style="padding: 14px 18px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; font-weight: 700;">Availability</span><br>
                    <span style="font-size: 15px; color: #1A2421; font-weight: 700;">${volunteerData.available}</span>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Volunteer Name</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${volunteerData.fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Email Address</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #0A4D3C;">${volunteerData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Phone / WhatsApp</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${volunteerData.phoneNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Location</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 600; color: #1A2421;">${volunteerData.businessLocation}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; color: #6B7774;">Prior Volunteer Experience?</td>
                  <td align="right" style="padding: 11px 0; border-bottom: 1px solid #F0ECE1; font-size: 14px; font-weight: 700; color: #1A2421; text-transform: capitalize;">${volunteerData.volunteerExperience}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; font-size: 14px; color: #6B7774;">Date Submitted</td>
                  <td align="right" style="padding: 11px 0; font-size: 14px; font-weight: 600; color: #1A2421;">${submittedDate}</td>
                </tr>
              </table>

              <div style="background-color: #FAF8F3; border-radius: 10px; padding: 14px 18px; margin-bottom: 14px;">
                <span style="font-size: 12px; font-weight: 700; color: #6B7774; text-transform: uppercase;">Relevant Experience &amp; Skills</span>
                <p style="margin: 6px 0 0 0; font-size: 14px; line-height: 22px; color: #1A2421;">${volunteerData.experienceOrSkills}</p>
              </div>

              <div style="background-color: #FAF8F3; border-left: 4px solid #0A4D3C; border-radius: 8px; padding: 14px 18px; margin-bottom: 28px;">
                <span style="font-size: 12px; font-weight: 700; color: #6B7774; text-transform: uppercase;">Why They Want to Volunteer</span>
                <p style="margin: 6px 0 0 0; font-size: 14px; line-height: 22px; color: #1A2421;">${volunteerData.interest}</p>
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="mailto:${volunteerData.email}?subject=Welcome%20to%20MamaMoni%20Volunteering" style="display: inline-block; background-color: #0A4D3C; color: #FFFFFF; font-size: 15px; font-weight: 700; text-decoration: none; padding: 14px 32px; border-radius: 10px;">Reply to Volunteer</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Community Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};


exports.signUpTemplate = (name, otp, otpExpiresAt) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Admin Account - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: rgba(245, 166, 35, 0.2); border: 1px solid #F5A623; color: #F5A623; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;">Admin Verification</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">Verify Your Staff Account</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello <strong style="color: #1A2421;">${name}</strong>, welcome to the MamaMoni Admin Portal! Use the One-Time Password (OTP) below to verify your email address and activate your account.
              </p>

              <!-- OTP Box -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3; border: 2px dashed #0A4D3C; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td align="center" style="padding: 24px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; letter-spacing: 1px; font-weight: 700;">Your Verification Code</span><br>
                    <span style="display: inline-block; margin: 10px 0; font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #0A4D3C;">${otp}</span><br>
                    <span style="font-size: 12px; color: #6B7774;">Expires at: <strong style="color: #1A2421;">${otpExpiresAt}</strong></span>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 13px; line-height: 20px; color: #6B7774; background-color: #FFF9EB; border-left: 3px solid #F5A623; padding: 12px 14px; border-radius: 6px;">
                <strong>Security Tip:</strong> Never share this code with anyone. If you did not create a MamaMoni admin account, you can safely ignore this email.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Admin Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

exports.forgotPasswordTemplate = (name, otp, otpExpiresAt) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Admin Password - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-size: 12px; font-weight: 800; padding: 5px 12px; border-radius: 999px;">Password Reset</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">Password Reset Request</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello <strong style="color: #1A2421;">${name}</strong>, we received a request to reset your MamaMoni Admin Portal password. Enter the OTP below to choose a new password.
              </p>

              <!-- OTP Box -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #0A4D3C; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td align="center" style="padding: 24px;">
                    <span style="font-size: 11px; color: #A7D7C5; text-transform: uppercase; letter-spacing: 1px; font-weight: 700;">Password Reset OTP</span><br>
                    <span style="display: inline-block; margin: 10px 0; font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #F5A623;">${otp}</span><br>
                    <span style="font-size: 12px; color: #FFFFFF;">${otpExpiresAt ? `Valid until: <strong>${otpExpiresAt}</strong>` : 'Valid for 5 minutes'}</span>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 13px; line-height: 20px; color: #6B7774; background-color: #FFF9EB; border-left: 3px solid #F5A623; padding: 12px 14px; border-radius: 6px;">
                <strong>Didn't request this?</strong> If you did not initiate a password reset, please disregard this email—your current password remains unchanged.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Security Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};


exports.resendOtpTemplate = (name, otp, otpExpiresAt) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Verification Code - MamaMoni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF8F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A2421;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; border: 1px solid #EAE5D9; overflow: hidden;">
          <tr><td style="height: 5px; background-color: #F5A623; font-size: 0; line-height: 0;">&nbsp;</td></tr>
          <tr>
            <td style="background-color: #0A4D3C; padding: 28px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="left">
                    <span style="display: inline-block; background-color: #F5A623; color: #0A4D3C; font-weight: 800; font-size: 16px; padding: 6px 11px; border-radius: 6px; margin-right: 8px;">M</span>
                    <span style="font-size: 20px; font-weight: 700; color: #FFFFFF;">MamaMoni</span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: rgba(245, 166, 35, 0.2); border: 1px solid #F5A623; color: #F5A623; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px;">New OTP Code</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0A4D3C;">Your New Verification Code</h1>
              <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4A5552;">
                Hello <strong style="color: #1A2421;">${name}</strong>, you requested a new One-Time Password (OTP) for your MamaMoni Admin Portal account. Use the fresh code below to complete your action:
              </p>

              <!-- OTP Box -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FAF8F3; border: 2px dashed #0A4D3C; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td align="center" style="padding: 24px;">
                    <span style="font-size: 11px; color: #6B7774; text-transform: uppercase; letter-spacing: 1px; font-weight: 700;">New One-Time Password</span><br>
                    <span style="display: inline-block; margin: 10px 0; font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #0A4D3C;">${otp}</span><br>
                    <span style="font-size: 12px; color: #6B7774;">Valid until: <strong style="color: #1A2421;">${otpExpiresAt}</strong></span>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 13px; line-height: 20px; color: #6B7774; background-color: #FFF9EB; border-left: 3px solid #F5A623; padding: 12px 14px; border-radius: 6px;">
                <strong>Security Note:</strong> Any previous verification codes sent to your email are now invalid. Never share this code with anyone.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F4F1EA; padding: 20px 36px; text-align: center; font-size: 12px; color: #6B7774;">
              MamaMoni Empowerment Foundation • Lagos, Nigeria<br>
              <a href="mailto:support@mamamoni.org" style="color: #0A4D3C; text-decoration: underline;">Admin Support</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};
