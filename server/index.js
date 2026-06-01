const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Health check
app.get("/", (req, res) => {
  res.json({ message: "GRADMINT API is running" });
});

// Routes
app.use("/api/issue", require("./routes/issue.routes"));
app.use("/api/verify", require("./routes/verify.routes"));
app.use("/api/revoke", require("./routes/revoke.routes"));
app.use("/api/search", require("./routes/search.routes"));
app.use("/api/student", require("./routes/student.routes"));
app.use("/api/pdf", require("./routes/pdf.routes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
