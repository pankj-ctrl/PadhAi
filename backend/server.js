const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

// Routes Import
const noteRoutes = require('./routes/noteRouter');
const pdfRoutes = require("./routes/pdfRoutes");
const chatRoutes = require("./routes/chatRoutes");
const pomodoroRoutes = require("./routes/pomodoroRoutes");




const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// API Routes setup
app.use('/api/notes', noteRoutes);
app.use('/api/auth', authRoutes);
app.use("/api/pdf", pdfRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/pomodoro", pomodoroRoutes);

// Basic Test Route
app.get('/', (req, res) => {
    res.send('PadhAI API is running! 🔥');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});