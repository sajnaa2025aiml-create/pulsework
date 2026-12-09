
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User.model");

const makeAdmin = async () => {
    try {
        const email = process.argv[2];

        if (!email) {
            console.log("Usage: node scripts/make-admin.js user@email.com");
            process.exitCode = 1;
            return;
        }

        await connectDB();

        const user = await User.findOneAndUpdate(
            { email: email.toLowerCase().trim() },
            { role: "admin" },
            { returnDocument: "after", runValidators: true }
        );

        if (!user) {
            console.log("User not found. Register this user first.");
            process.exitCode = 1;
            return;
        }

        console.log(`${user.email} is now an admin.`);
    } catch (error) {
        console.error("Admin promotion failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

makeAdmin();
