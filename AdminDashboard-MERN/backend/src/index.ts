import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import router from './routes/route';
import cookieParser from 'cookie-parser';
import path from "path";
dotenv.config({ path: path.resolve(__dirname, "../.env") });


const app = express();
const port = process.env.PORT || 3001;
app.use(cors({
  origin: 'http://localhost:3000', // Allow frontend access
  methods: 'GET, POST, PUT, DELETE',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());


const MONGO_URI = process.env.MONGO_URI as string;

if (!MONGO_URI) {
  throw new Error("⚠️ MONGO_URI is not defined in .env file!");
}

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Error connecting to MongoDB:", err));


// main route
app.use('/api/v1/', router);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
