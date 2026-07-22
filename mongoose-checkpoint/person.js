// Import mongoose
const mongoose = require("mongoose");

// Create Person Schema
const personSchema = new mongoose.Schema({
  // Required name field
  name: {
    type: String,
    required: true
  },

  // Age field
  age: {
    type: Number
  },

  // Array of favorite foods
  favoriteFoods: {
    type: [String]
  }
});

// Export Person model
module.exports = mongoose.model("Person", personSchema);