
const express = require("express");

const cors = require("cors");

require("dotenv").config();

const uploadRoutes = require(
  "./routes/uploadRoutes"
);

const queryRoutes = require(
  "./routes/queryRoutes"
);

const adminRoutes = require(
  "./routes/adminRoutes"
);

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", uploadRoutes);

app.use("/api", queryRoutes);

app.use("/api", adminRoutes);

app.get("/", (req, res) => {
  res.send("Backend is working");
});

app.listen(process.env.PORT || 5000, () => {
  console.log(
    `Server running on port ${
      process.env.PORT || 5000
    }`
  );
});