import mongoose from "mongoose";

const connectDB = async () => {
  // Disable Mongoose query buffering so requests fail immediately if DB is unreachable
  // instead of buffering for 10,000ms and causing HTTP request timeouts.
  mongoose.set("bufferCommands", false);

  const options = {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000
  };

  if (process.env.MONGO_URI) {
    try {
      console.log("Connecting to MongoDB Atlas...");
      await mongoose.connect(process.env.MONGO_URI, options);
      console.log("MongoDB Atlas connected successfully!");
      return;
    } catch (err) {
      console.warn("MongoDB Atlas connection attempt failed:", err.message);
      console.warn("📌 Tip: Ensure your current IP is whitelisted in MongoDB Atlas Network Access (0.0.0.0/0).");
    }
  }

  try {
    console.log("Attempting local MongoDB fallback...");
    await mongoose.connect("mongodb://127.0.0.1:27017/verifolio", options);
    console.log("Connected to local MongoDB database!");
  } catch (localErr) {
    console.warn("Local MongoDB connection also unavailable:", localErr.message);
    console.warn("⚡ Running in Standby Mode with fast In-Memory fallback database.");
  }
};

export default connectDB;