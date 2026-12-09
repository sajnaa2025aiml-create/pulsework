
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");

dotenv.config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");
const activityRoutes = require("./routes/activity.routes");
const attachmentRoutes = require("./routes/attachment.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();

// Security middleware
app.use(helmet());

// Allow frontend communication
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}));

// Parse JSON request bodies
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "PulseWorks AI Backend is running!"
    });
});

// Authentication routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/activities", activityRoutes);
app.use("/api/v1/tasks", attachmentRoutes);
app.use("/api/v1/admin", adminRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Connect database before starting server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`PulseWorks AI server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
