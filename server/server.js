const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// ✅ CORS
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

// ✅ MONGO DB (ONLY ONE CONNECTION - ATLAS)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected 🚀"))
  .catch(err => console.log("MongoDB ERROR ❌", err));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));

// Server
app.listen(3001, () => {
  console.log("Server running on 3001");
});