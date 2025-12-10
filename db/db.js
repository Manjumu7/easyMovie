import mongoose from "mongoose";

const connectDB=async()=>{
    try {
        const res=await mongoose.connect(process.env.MONGODB_URL)
        console.log("mongoDB connected")
    } catch (error) {
        console.log("failed to connect")
    }
}

export default connectDB