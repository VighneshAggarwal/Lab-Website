const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const http = require('http').Server(app);
app.use(cors());
app.use(express.json()); 

mongoose.connect("mongodb+srv://vighneshaggarwal03_db_user:g1N10BY5bAtyEkAu@lab-website-db.zsfp4dv.mongodb.net/?retryWrites=true&w=majority&appName=lab-website-db")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

const { Research, Scholar } = require('./Models/UserModel'); 

// Get all research
app.get("/api/research", async (req, res) => {
  try {
    const researchList = await Research.find();
    res.json(researchList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all scholars
app.get("/api/scholars", async (req, res) => {
  try {
    const scholars = await Scholar.find();
    res.json(scholars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


http.listen(3000, function(){
    console.log('Server is running');
})