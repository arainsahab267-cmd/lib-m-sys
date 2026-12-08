import mongoose from "mongoose"

const schema = new mongoose.Schema({
    otp: {
        type: String,
        required: [true, "otp is require"]
    },
    otpType: {
        type: String,
        enum: ["register", "login", "forget-password"],
        required: [true, "otp type is require"]
    },
    expireAt: {
        type: Date,
        required: [true, "otp expire date is require"]
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "user id is require"]
    }
}, {
    versionKey: false,
    timestamps: true
})

const Otp = mongoose.model("otps", schema)
export default Otp