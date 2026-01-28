/*const transporter = require("../config/mail");

module.exports = async (to, subject, text) => {
  await transporter.sendMail({
    from: `"NeoCart" <${process.env.MAIL_USER}>`,
    to,
    subject,
    text
  });
}; */

// TEMPORARY EMAIL DISABLED

const sendEmail = async (to, subject, message) => {
  console.log("=================================");
  console.log("TEMP OTP MODE (NO EMAIL)");
  console.log("To:", to);
  console.log("OTP:", message);
  console.log("=================================");
};

module.exports = sendEmail;
