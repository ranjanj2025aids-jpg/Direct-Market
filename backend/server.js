require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();
const port = Number(process.env.PORT) || 5001;

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);

async function startServer() {
  try {
    await connectDB();
    app.listen(port, function () {
      console.log("Server is running on port " + port);
    });
  } catch (error) {
    console.error("Server failed to start:", error);
    process.exit(1);
  }
}

startServer();
