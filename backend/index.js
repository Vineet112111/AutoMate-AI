import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectToMongoDB from "./config/db.js";
dotenv.config();

const app = express();


const PORT = process.env.PORT || 8000;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
    connectToMongoDB();
  console.log(`Server is running on port ${PORT}`);
});
