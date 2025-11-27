import express from "express";
import cors from "cors"; // Ye import karein
import "dotenv/config";
import authRoutes from "./routes/authRoutes.js";
import { connectDb } from "./lib/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

// CORS enable karein - sabse pehle
app.use(
  cors({
    origin: "*", // Development ke liye - sab origins allow
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log("Server is running at", PORT);
  connectDb();
});
