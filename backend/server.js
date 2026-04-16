const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin:"*"
}));
app.use(express.json());

const pasteRoutes = require("./routes/paste");
app.use("/api", pasteRoutes);

app.get("/", (req, res) => {
  res.send("Server running ✅");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});