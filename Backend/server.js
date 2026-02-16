const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const employeeRoutes = require("./routes/employeeRoutes");

// Use Routes
app.use("/api/employees", employeeRoutes);

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/employeedb")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("Server is Running");
});

// Server Port
const PORT = 5000;

// Start Server
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
