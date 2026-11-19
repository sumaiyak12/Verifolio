import mongoose from "mongoose";

const directUri = "mongodb://sumaiyaakhann07_db_user:KZQJWebwURSs4tXf@cluster0-shard-00-00.d28t4yj.mongodb.net:27017,cluster0-shard-00-01.d28t4yj.mongodb.net:27017,cluster0-shard-00-02.d28t4yj.mongodb.net:27017/verifolio?ssl=true&replicaSet=atlas-13a8l3-shard-0&authSource=admin&retryWrites=true&w=majority";

console.log("Testing direct connection to shard nodes...");

try {
  await mongoose.connect(directUri, { serverSelectionTimeoutMS: 5000 });
  console.log("SUCCESS: Direct connection to MongoDB Atlas worked!");
  process.exit(0);
} catch (err) {
  console.error("Direct connection error:", err.message);
  process.exit(1);
}
