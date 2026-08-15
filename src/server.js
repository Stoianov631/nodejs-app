const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Hello from Node.js!",
    hostname: require("os").hostname()
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok"
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is listening on port ${port}`);
});