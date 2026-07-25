const User = require("../models/User");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
            message: "All fields are required"
            });
        }
        const exist = await User.findOne({ email });    
        if (exist) {
            return res.status(400).json({
            message: "Email already exists"
            });
        }
        const hash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hash
        });

        res.status(201).json({
            message: "Registration Successful"
        });

        } catch (err) {
            res.status(500).json({
            message: err.message
        });

        }

};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
            message: "Invalid Email"
            });
        }

        const check = await bcrypt.compare(password, user.password);

        if (!check) {
            return res.status(400).json({
            message: "Invalid Password"
            });
        }

        const token = jwt.sign(
        {id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
        );

        res.json({
            token,
            name: user.name
        });

        } 
    catch (err) {

        res.status(500).json({
        message: err.message
        });

    }

};

exports.registeradmin = async (req, res) => {

    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
            message: "All fields are required"
            });
        }
        const exist = await Admin.findOne({ email });    
        if (exist) {
            return res.status(400).json({
            message: "Email already exists"
            });
        }
        const hash = await bcrypt.hash(password, 10);

        const user = await Admin.create({
            name,
            email,
            password: hash
        });

        res.status(201).json({
            message: "Registration Successful"
        });

        } catch (err) {
            res.status(500).json({
            message: err.message
        });

        }

};

exports.loginadmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Admin.findOne({ email });
        if (!user) {
            return res.status(400).json({
            message: "Invalid Email"
            });
        }

        const check = await bcrypt.compare(password, user.password);

        if (!check) {
            return res.status(400).json({
            message: "Invalid Password"
            });
        }

        const token = jwt.sign(
        {id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
        );

        res.json({
            token,
            name: user.name
        });

        } 
    catch (err) {

        res.status(500).json({
        message: err.message
        });

    }

};