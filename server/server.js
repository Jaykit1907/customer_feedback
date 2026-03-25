const express = require("express");
const cors = require("cors");
const connectDB = require("./config");
require("dotenv").config();
const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/feedback", require("./routes/feedback"));

app.listen(5000, () => console.log("Server running"));