const express = require('express');
const jwt = require('josnwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/model');

const router = express.Router();

router.post('/register'), async (req, res) => {

    try {
        const { name, email, password } = req.body;

        const existing_user = User.find({ email });
        if (existing_user) {
            res.json({
                message: "email is already in use"
            });
        }

        const hashPass = bcrypt.hashSync({ password }, 10);

        User.create({
            name: name,
            email: email,
            password: hashPass,
            role: "student"
        });

        res.json({
            message: "user created successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: "internal server error",
            error: err.message,
        });
    }
}


router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = User.find({ email });
        if (!user) {
            return res.status(400).json({
                message: "user not found"
            });
        };

        const isMatch = bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "invalid credentials"
            });
        };

        const token = jwt.sign({
            userId: user._id,
            role: user.role
        },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "logged in successfully",
            headers: {
                authorization: token
            }
        });
    } catch (err) {
        res.status(500).json({
            message: "internal server error",
            error: err.message
        });
    }
});

module.exports = router;
