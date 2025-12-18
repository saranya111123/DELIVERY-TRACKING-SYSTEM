import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import deliveryRoutes from "./routes/deliveryRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));
app.use("/api/auth", authRoutes);
app.use("/api/delivery", deliveryRoutes);
app.use("/api/users", userRoutes);
// ✅ MongoDB Connection Test
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: "deliveryDB"
  })
  .then(() => console.log("✅ MongoDB connected successfully to deliveryDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Routes


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "admin.html"));
});

// ✅ Serve HTML pages explicitly
app.get("/admin.html", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "admin.html"));
});

app.get("/viewAll.html", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "viewAll.html"));
});

app.get("/login.html", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "login.html"));
});

app.get("/register.html", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "register.html"));
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
