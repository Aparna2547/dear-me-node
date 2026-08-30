import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from "dns";

dotenv.config();
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'dear-me',
    });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  }finally{
    console.log('MongoDB connection ',process.env.MONGODB_URI);
  }
};

export default connectDB;
