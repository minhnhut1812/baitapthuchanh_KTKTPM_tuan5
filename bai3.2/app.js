const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/test");

const Test = mongoose.model("Test", { name: String });

app.post("/", async (req, res) => {
  const t = new Test({ name: req.body.name });
  await t.save();
  res.send(t);
});

app.get("/", async (req, res) => {
  const data = await Test.find();
  res.send(data);
});

app.listen(3003, () => console.log("Running"));