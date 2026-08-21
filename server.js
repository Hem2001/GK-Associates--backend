const express = require("express");
const cors = require("cors");
require("dotenv").config();

const uploadRoutes = require("./routes/uploadRoutes");
const queryRoutes = require("./routes/queryRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", uploadRoutes);
app.use("/api", queryRoutes);
app.use("/api", adminRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "GK Associates backend is working",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`GK Associates backend running on port ${PORT}`);
});