const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");


// REGISTER USER
router.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // check existing user
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.json({ message: "User already exists" });
        }

        // create new user
        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.json({ message: "User registered successfully" });

    } catch(error){
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }

});

// LOGIN USER
router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if(!user){
            return res.json({ message: "User not found" });
        }

        if(user.password !== password){
            return res.json({ message: "Invalid password" });
        }

        // create token
const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
);

res.json({
    message: "Login successful",
    token: token
});


    } catch(error){
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }

});

module.exports = router;
