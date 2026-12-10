const express = require("express");
require("dotenv").config();
const cors = require("cors");

const cookieParser = require("cookie-parser");



const app = express();
const PORT = process.env.PORT || 2000;

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

const dbConnect = require("./config/dbConnection");

dbConnect();

const route = require("./routes/routes");
app.use("/api", route);

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.listen(PORT, () => {
  console.log(`App is running on ${PORT}`);
});
