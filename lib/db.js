import mongoose from "mongoose";

const connectDB = async () => {
    if (mongoose.connections.readyState >= 1) {
        return;
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
}

export default connectDB;
