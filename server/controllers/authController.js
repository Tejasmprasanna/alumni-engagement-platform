const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log("LOGIN ATTEMPT:", email);

        const user = await User.findOne({ email });

        if (!user) {
            console.log("USER NOT FOUND");
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            console.log("PASSWORD WRONG");
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || "secret123",
            { expiresIn: "7d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
        });

        console.log("LOGIN SUCCESS");

        res.json({
            id: user._id,
            email: user.email,
            role: user.role,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

exports.me = async (req, res) => {
    try {
        const token = req.cookies.token;

        if (!token) return res.status(401).json({});

        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
        const user = await User.findById(decoded.id).select("-password");

        if (!user) return res.status(401).json({});

        res.json(user);
    } catch (err) {
        res.status(401).json({});
    }
};
