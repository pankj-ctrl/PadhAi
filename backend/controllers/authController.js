const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. User Signup (Register)
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check agar user pehle se hai
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        // Password Hash (Encrypt) karna
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Naya User create karna
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Token banana
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

        res.status(201).json({
            success: true,
            data: { _id: user._id, name: user.name, email: user.email, xp: user.xp, streak: user.streak },
            token
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. User Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // User dhoondo
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Password match karo
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }

        // Token banana
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

        res.status(200).json({
            success: true,
            data: { _id: user._id, name: user.name, email: user.email, xp: user.xp, streak: user.streak },
            token
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { registerUser, loginUser };