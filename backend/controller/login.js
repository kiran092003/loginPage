const { model } = require("mongoose");
const loginSchema = require("../model/login");
const bcrypt = require('bcryptjs');
const jwt=require("jsonwebtoken");

const Login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if(!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await loginSchema.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }
        await user.save(); 
        const id = user._id;
        const token=jwt.sign({id,email},process.env.JWT_SECRET,{expiresIn:'7d'});
        res.status(200).json({ message: 'Login successful', user , token});
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const Register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const existingEmail = await loginSchema.findOne({ email: email.toLowerCase() });
        if (existingEmail) {
            return res.status(409).json({ message: 'Email already exists' });
        }
        const existingUser = await loginSchema.findOne({ name: name.trim() });
        if (existingUser) {
            return res.status(409).json({ message: 'Username already exists' });
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const newUser = new loginSchema({ 
            name: name.trim(), 
            email: email.toLowerCase().trim(), 
            password: hashedPassword,
        });
        await newUser.save();
        const userResponse = newUser.toObject();
        delete userResponse.password;
        res.status(201).json({ message: 'User registered successfully', user: userResponse });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports={
    Login,Register
}