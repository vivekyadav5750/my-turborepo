
import express from "express";

const app = express();

app.get('', (req, res) => {
    res.send("Hello World! This is http-server");
})

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
