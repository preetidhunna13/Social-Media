const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');


async function authMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
             message: 'Unauthorized access, please login first' 
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);// token sahi hoga to save hojega

        const user = await userModel.findOne({
            _id: decoded.id
        });

        req.user = user; // user ko request object me save kar rahe hain taaki baaki controllers use kar sakein
        next(); // token sahi hoga to next middleware ya controller function call hoga
    } catch (err) {
        return res.status(401).json({
            message: 'Invalid token, please login again'
        });
    }

}

module.exports = authMiddleware;