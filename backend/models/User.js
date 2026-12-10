const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  contactNo: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["USER", "ADMIN", "DIETITIAN"],
    required: true,
    default: "USER",
  },
  age: {
    type: Number,
    required: false,
    default: null,
  },
  height: {
    type: Number,
    required: false,
    default: null,
  },
  weight: {
    type: Number,
    required: false,
    default: null,
  },
  targetWeight: {
    type: Number,
    required: false,
    default: null,
  },
  gender: {
    type: String,
    enum: ["Male", "Female"],
    default: null,
  },
  dietPreference: {
    type: String,
    required: false,
    default: null,
  },
  activityLevel: {
    type: String,
    enum: [
      "Sedentary",
      "Lightly Active",
      "Moderately Active",
      "Very Active",
      "Extremely Active",
    ],
    default: null,
  },
  BMR: {
    type: Number,
    required: false,
    default: null,
  },
  allergy: {
    type: String,
    required: false,
    default: null,
  },
  disease: {
    type: String,
    required: false,
    default: null,
  },
  goal: {
    type: String,
    enum: ["Weight Loss", "Weight Gain"],
    default: null,
  },
  hairTexture: {
    type: String,
    required: false,
    default: null,
  },
  hairType: {
    type: String,
    required: false,
    default: null,
  },
  damageCount: {
    type: String,
    required: false,
    default: null,
  },
  skinType: {
    type: String,
    required: false,
    default: null,
  },
  stressDescription: {
    type: String,
    required: false,
    default: null,
  },
});

module.exports = mongoose.model("user", userSchema);
