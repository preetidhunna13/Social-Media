const userModel = require('../models/user.model.js');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function registerController(req, res) {
    const { username, password } = req.body;

    const existingUser = await userModel.findOne({username});

    if (existingUser) {
        return res.status(400).json({
            message: 'Username already exists'
        });
    }

    const user = await userModel.create({
        username, 
        password: await bcrypt.hash(password, 10) // Hash the password before saving 
    });

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);

    res.cookie('token', token)

    return res.status(201).json({
        message: 'User registered successfully',
        token
    });
}

// async function userController(req, res) {
//     const token = req.cookies.token;
// }
async function loginController(req, res) {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username });

    if(!user){
        return res.status(400).json({
            message: 'User not found'
        });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message: 'Invalid password'
        });
    }

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);

    res.cookie('token', token);

    return res.status(200).json({
        message: 'User logged in successfully',
        username: user.username,
        id: user._id
    });
}

module.exports = {
    registerController,
    loginController
}