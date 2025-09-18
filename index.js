const express = require("express");
const cors = require("cors");
const joinDB = require("./config/db");
const useRoute = require("./models/routes/userRoutes");
require("dotenv").config();

const app = express();
joinDB();

app.use(cors()); // temporarily allow all origins

app.use(express.json());
app.use("/api", useRoute);

app.get('/api/test', (req, res) => {
  res.json({ message: "API is working" });
});

app.get('/', (req, res) => {
  res.send("This is express js");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`server connected to http://localhost:${PORT}`);
});
