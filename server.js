const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const authroutes = require("./routes/authroutes");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());

// ✅ Replace this
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authroutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is listening to port ${PORT}`);
});