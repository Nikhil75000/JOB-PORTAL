import mongoose from "mongoose";

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    console.warn("Server will continue without MongoDB. Whitelist your IP in MongoDB Atlas to enable database features.");
  }
};

export default connectDB;
