const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/savingsApp")
  .then(async () => {
    console.log("MongoDB connected");

    const existing = await User.findOne({ email: "admin@test.com" });

    if (existing) {
      console.log("Admin already exists");
      process.exit();
    }

    await User.create({
      name: "Admin",
      email: "admin@test.com",
      password: "123456",
      role: "admin"
    });

    console.log("Admin created successfully");
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
