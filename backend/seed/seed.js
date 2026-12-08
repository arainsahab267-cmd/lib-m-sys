import "dotenv/config"
import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import User from "../model/user.model.js"

async function seed() {
    await mongoose.connect(process.env.MONGO_URL)

    const user = await User.findOne({ email: "librarian@library.com" })

    if (user) {
        console.log("seed librarian already exists")
    } else {
        const hashPass = await bcrypt.hash("123456", 10)
        await User.create({
            name: "Head Librarian",
            email: "librarian@library.com",
            password: hashPass,
            role: "librarian",
            isVerified: true
        })
        console.log("seed librarian created")
    }

    process.exit()
}

seed()
