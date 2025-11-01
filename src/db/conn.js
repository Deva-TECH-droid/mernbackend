const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/mernregistration")
  .then(() => {
    console.log("✅ MongoDB connection successful!");
  })
  .catch((err) => {
    console.log("❌ MongoDB connection failed:", err.message);
  });
