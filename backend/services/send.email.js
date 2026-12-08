import nodemailer from "nodemailer"

const transport = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
        user: process.env.SYSTEM_EMAIL,
        pass: process.env.SYSTEM_EMAIL_PASS,
    }
})

async function sendEmail(email, subject, otp) {
    try {
        await transport.sendMail({
            from: process.env.SYSTEM_EMAIL,
            to: email,
            subject,
            html: `verify your OTP ${otp} it will expire in 15 min`
        })
    } catch (error) {
        console.log(error.message)
        throw error
    }
}

export default sendEmail
