const express = require('express');
const userModel = require('../models/user.model.js');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { registerController, loginController } = require('../controllers/auth.controller.js');


// 3 api:- POST/register , POST/login, GET/user[protected:- login ni h to access ni kr skta]

//api callbck = controller function => async line jo h
router.post('/register',registerController, async (req, res) => {
    const { username, password } = req.body;

    const existingUser = await userModel.findOne({
        username
    });

    if (existingUser) {
        return res.status(409).json({
            message: 'Username already exists'
        });
    }

    const user = await userModel.create({
         username, password 
    });

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)
    //token generate krne ke liye jwt.sign() use hota h

    res.cookie('token', token,{
        expires: new Date(Date.now() + 1000 * 60 * 40), // 40 minutes
    })

    res.status(201).json({
        message: 'User registered successfully',
        user//isse user data share hoga
    });
})


router.get('/user' ,async (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized token not found'
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findOne({
            _id: decoded.id
        })

        return res.status(200).json({
            message: 'User data fetched successfully',
            user
        })

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token'
        })
    }
})

router.post('/login',loginController, async (req, res) => {
    const { username, password } = req.body;

    const user = await userModel.findOne({username})

    if (!user) {
        return res.status(404).json({
            message: 'User account not found'
        })
    }

    const isPasswordValid = user.password === password;
    if (!isPasswordValid) {
        return res.status(401).json({
            message: 'Invalid password'
        })
    }

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
    res.cookie('token', token, {
        expires: new Date(Date.now() + 1000 * 60 * 40), // 40 minutes
    })

    res.status(200).json({
        message: 'User logged in successfully',
        user
    })
})

router.get('/logout', (req, res) => {
    res.clearCookie('token')

    res.status(200).json({
        message: 'User logged out successfully'
    })
})

module.exports = router;