import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World! This is ws-server");
});

app.listen(3003, () => {
  console.log("Server is running on port 3003");
});
