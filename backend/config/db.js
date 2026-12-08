import mongoose from "mongoose"

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("mongodb connected")
    } catch (error) {
        console.log(error.message)
    }
}

export default connectDB
