const { transporter } = require("./transport");

const sendEmail = async ({ to, subject, text, html }) => {
    const mailOptions = {
        from: process.env.EMAIL_FROM || '"vox_code" <noreply@vox_code.com>',
        to,
        subject,
        text,
        html,
    };

    return transporter.sendMail(mailOptions);
};

module.exports = { sendEmail };
