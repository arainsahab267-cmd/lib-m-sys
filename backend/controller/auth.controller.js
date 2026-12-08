import User from "../model/user.model.js"
import bcrypt from "bcryptjs"
import otpGen from "../services/otpGen.js"
import Otp from "../model/otp.model.js"
import sendEmail from "../services/send.email.js"

// otp banao, save karo aur email par bhejo (register aur login dono ke liye)
async function createAndSendOtp(user, otpType) {
    // purane otp hatao
    await Otp.deleteMany({ userId: user._id, otpType })

    const otp = otpGen()

    await Otp.create({
        otp,
        otpType,
        expireAt: Date.now() + 15 * 60 * 1000,
        userId: user._id
    })

    const subject = otpType === "login" ? "Login OTP" : "Register OTP"
    await sendEmail(user.email, subject, otp)
}

// 1) register
export async function register(req, res) {
    try {
        const { name, password } = req.body
        const email = req.body.email.toLowerCase()

        const user = await User.findOne({ email })
        if (user && user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "email already exists"
            })
        }

        const hashPass = await bcrypt.hash(password, 10)

        let newUser = user
        if (user) {
            // email verify nahi hui thi, data update karo
            user.name = name
            user.password = hashPass
            await user.save()
        } else {
            newUser = await User.create({
                name,
                email,
                password: hashPass
            })
        }

        await createAndSendOtp(newUser, "register")

        return res.status(201).json({
            success: true,
            message: "user create successfull, otp sent to email",
            user: { _id: newUser._id, name: newUser.name, email: newUser.email }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// 2) login: email + password check karo, phir OTP email par bhejo
export async function login(req, res) {
    try {
        const { password } = req.body
        const email = req.body.email.toLowerCase()

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "email or password is wrong"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "email or password is wrong"
            })
        }

        // email kabhi verify nahi hui to pehle register wali verification
        if (!user.isVerified) {
            return res.status(403).json({
                success: false,
                notVerified: true,
                message: "email is not verified, please verify first"
            })
        }

        await createAndSendOtp(user, "login")

        return res.status(200).json({
            success: true,
            message: "otp sent to email"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// 3) verify otp (register aur login dono ke liye)
export async function verifyOtp(req, res) {
    try {
        const { otp } = req.body
        const email = req.body.email.toLowerCase()
        const otpType = req.body.otpType || "register"

        if (otpType !== "register" && otpType !== "login") {
            return res.status(400).json({
                success: false,
                message: "invalid otp type"
            })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found"
            })
        }
        if (otpType === "register" && user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "email already verified"
            })
        }
        if (otpType === "login" && !user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "email is not verified"
            })
        }

        const otpData = await Otp.findOne({
            userId: user._id,
            otpType,
            otp
        })
        if (!otpData) {
            return res.status(400).json({
                success: false,
                message: "invalid otp"
            })
        }
        if (otpData.expireAt < Date.now()) {
            return res.status(400).json({
                success: false,
                message: "otp expired"
            })
        }

        // register ke waqt email verified mark karo
        if (otpType === "register") {
            user.isVerified = true
            await user.save()
        }

        await Otp.deleteMany({ userId: user._id, otpType })

        return res.status(200).json({
            success: true,
            message: otpType === "login" ? "login successfull" : "email verified, librarian registered",
            user: { _id: user._id, name: user.name, email: user.email, role: user.role }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// 4) resend otp
export async function resendOtp(req, res) {
    try {
        const email = req.body.email.toLowerCase()
        const otpType = req.body.otpType || "register"

        if (otpType !== "register" && otpType !== "login") {
            return res.status(400).json({
                success: false,
                message: "invalid otp type"
            })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found"
            })
        }
        if (otpType === "register" && user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "email already verified"
            })
        }
        if (otpType === "login" && !user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "email is not verified"
            })
        }

        await createAndSendOtp(user, otpType)

        return res.status(200).json({
            success: true,
            message: "new otp sent to email"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}