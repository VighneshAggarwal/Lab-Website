const mongoose = require('mongoose');

const researchSchema = new mongoose.Schema({
  title: String,
  year: Number,
  description: String,
  pdfLink: String
});

const scholarSchema = new mongoose.Schema({
  name: String,
  topic: String,
  yearJoined: Number,
  email: String
});

const Research = mongoose.model("Research", researchSchema);
const Scholar = mongoose.model("Scholar", scholarSchema);

module.exports = { Research, Scholar };
