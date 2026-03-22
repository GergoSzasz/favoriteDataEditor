import mongoose from "mongoose";

const { Schema, model } = mongoose;

const dogSchema = new Schema({
  name: { type: String, required: true },
  breed: String,
  age: Number,
  vaccinated: Boolean,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default model("Dog", dogSchema);
