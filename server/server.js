import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Dog from "./model/Dog.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://GergoSzasz:Test123@cluster0.jxjstv8.mongodb.net/?appName=Cluster0",
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.listen(3005, () => console.log("Server running on port 3005"));

app.post("/api/dogs", async (req, res) => {
  try {
    const dog = new Dog({
      ...req.body,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    const saved = await dog.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.get("/api/dogs", async (req, res) => {
  const dogs = await Dog.find();
  res.json(dogs);
});

app.get("/api/dogs/:id", async (req, res) => {
  const dog = await Dog.findById(req.params.id);
  res.json(dog);
});

app.put("/api/dogs/:id", async (req, res) => {
  try {
    const dog = await Dog.findById(req.params.id);
    Object.assign(dog, req.body, { updatedAt: Date.now() });
    const updated = await dog.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.delete("/api/dogs/:id", async (req, res) => {
  const result = await Dog.deleteOne({ _id: req.params.id });
  res.json(result);
});
