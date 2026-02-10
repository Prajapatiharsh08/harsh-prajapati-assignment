const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const documentRoutes = require("./routes/documentRoutes");
const qaRoutes = require("./routes/qaRoutes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/documents", documentRoutes);
app.use("/qa", qaRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () =>
  console.log(`Server is running`)
);
