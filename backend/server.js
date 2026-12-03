
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const errorMiddleware = require("./middleware/errorMiddleware");


dotenv.config();


const connectDB = require("./config/db");
connectDB();


const userRoutes = require("./routes/userRoutes");


const app = express();


app.use(cors());
app.use(express.json());


app.use("/api/users", userRoutes);


app.use(errorMiddleware);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});

