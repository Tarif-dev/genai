const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.SENDGRID_API_KEY);


// const msg = {
//   to: "tarifhussain212@gmail.com", // Change to your recipient
//   from: "tarifhussain2108@gmail.com", // Change to your verified sender
//   subject: "Sending with SendGrid is Fun",
//   text: "and easy to do anywhere, even with Node.js",
//   html: "<strong>and easy to do anywhere, even with Node.js</strong>",
// };
// sgMail
//   .send(msg)
//   .then(() => {
//     console.log("Email sent");
//   })
//   .catch((error) => {
//     console.error(error);
//   });
const sendEmail = async (to, subject, text, html) => {
  const msg = {
    to: to, // Change to your recipient
    from: `<${process.env.EMAIL_USER}>`, // Change to your verified sender
    subject: subject,
    text: text,
    html: html,
  };
  sgMail
    .send(msg)
    .then(() => {
      console.log("Email sent");
    })
    .catch((error) => {
      console.error(error);
    });
};


async function sendRegistrationEmail(userEmail,name) {
   const subject = "Welcome to Interview Master!";
   const text = `Hi ${name},\n\nThank you for registering with Interview Master! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out to our support team.\n\nBest regards,\nThe Interview Master Team`;
   const html = `<p>Hi ${name},</p><p>Thank you for registering with Interview Master! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out to our support team.</p><p>Best regards,<br>The Interview Master Team</p>`;
   await sendEmail(userEmail, subject, text, html);          
}

async function sendVerificationEmail(userEmail,name,verificationLink) {
  const subject = "Verify Your Email for Interview Master";
  const text = `Hi ${name},\n\nPlease verify your email address by clicking the link below:\n${verificationLink}\n\nIf you did not create an account, please ignore this email.\n\nBest regards,\nThe Interview Master Team`;
  const html = `<p>Hi ${name},</p><p>Please verify your email address by clicking the link below:</p><a href="${verificationLink}">Verify Email</a><p>If you did not create an account, please ignore this email.</p><p>Best regards,<br>The Interview Master Team</p>`;
  await sendEmail(userEmail, subject, text, html);          
}   

module.exports = {
  sendRegistrationEmail,
  sendVerificationEmail
};