const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,//username sbka alg alg hoga:- mongoose schema level validation bolte h isse
        required: true,
    },
    password:{
        type: String,
    }
})


const userModel = mongoose.model('User', userSchema);
module.exports = userModel;