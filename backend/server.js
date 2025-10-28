import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import router from './Routes/routes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

console.log('🧩 MONG_URI from .env:', process.env.MONG_URI);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONG_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
  }
};
connectDB();

app.use('/register', router);

app.use((req, res) => {
  res.status(404).send(`Route not found: ${req.originalUrl}`);
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
