const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const authMiddleware = require("../middleware/authMiddleware");


// ADD APPLICATION
router.post("/add", authMiddleware, async (req, res) => {


    try {
        const { company, role, status } = req.body;

        const newApp = new Application({
    company,
    role,
    status,
    userId: req.user.id
});


        await newApp.save();

        res.json({ message: "Application saved" });

    } catch(error){
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

// GET ALL APPLICATIONS
router.get("/all", authMiddleware, async (req, res) => {

    try {
        const apps = await Application.find({ userId: req.user.id });
        res.json(apps);
    } catch(error){
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});


module.exports = router;
