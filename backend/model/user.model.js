import mongoose from "mongoose"

const schema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is require"]
    },
    email: {
        type: String,
        required: [true, "email is require"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "password is require"]
    },
    role: {
        type: String,
        default: "librarian"
    },
    isVerified: {
        type: Boolean,
        default: false
    }
}, {
    versionKey: false,
    timestamps: true
})

const User = mongoose.model("users", schema)

export default User
