const forgotPassword = (otp, userName) => {
    return {
        subject: "Password Reset OTP",
        text: `Hi ${userName}, your OTP is: ${otp}. It will expire in 10 minutes.`,
        html: `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>One Time Password on Reset Password Request</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background-color: #f4f4f7;
                        color: #333;
                        padding: 0;
                        margin: 0;
                    }
                    .container {
                        max-width: 600px;
                        margin: 30px auto;
                        background: #ffffff;
                        padding: 30px;
                        border-radius: 10px;
                        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                    }
                    .header {
                        text-align: center;
                        padding-bottom: 20px;
                    }
                    .header h2 {
                        color: #4a90e2;
                    }
                    .otp-box {
                        font-size: 28px;
                        font-weight: bold;
                        color: #ffffff;
                        background-color: #4a90e2;
                        padding: 15px 25px;
                        display: inline-block;
                        border-radius: 6px;
                        letter-spacing: 3px;
                        margin: 20px 0;
                    }
                    .footer {
                        margin-top: 30px;
                        font-size: 13px;
                        text-align: center;
                        color: #999;
                    }
                    .footer a {
                        color: #4a90e2;
                        text-decoration: none;
                    }
                    @media only screen and (max-width: 600px) {
                        .container {
                            padding: 20px;
                        }
                        .otp-box {
                            font-size: 24px;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>Hello, ${userName}</h2>
                        <p>You requested a password reset. Use the OTP below:</p>
                        <div class="otp-box">${otp}</div>
                        <p>This OTP is valid for <strong>10 minutes</strong>.</p>
                    </div>
                    <div class="footer">
                        <p>If you didn’t request this, you can safely ignore this email.</p>
                        <p>&copy; ${new Date().getFullYear()} vox-code. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
        `,
    };
};

module.exports = { forgotPassword };
