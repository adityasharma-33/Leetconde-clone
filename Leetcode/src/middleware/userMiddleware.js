const jwt = require('jsonwebtoken');
const User = require('../models/user');
const redisClient = require('../config/redis');
const userMiddleware = async(req,res,next)=>{
    try{
        const {token} = req.cookies;
        if(!token){
            throw new Error("token is not present")
        }
        const payload = jwt.verify(token,process.env.JWT_KEY);
        const {_id} = payload;
        if(!_id){
            throw new Error("Invalid token")
        }
        const result = await User.findById(_id);
        if(!result){
            throw new Error("Invalid user");
        }
        const isBlocked = await redisClient.exists(`token:${token}`);
        if(isBlocked){
            throw new Error("Invalid token");
        }
        req.result = result;
        next();
    }
   catch(err){
        console.error("Middleware Error:", err); // ✅ Error log करें
        res.status(503).json({ 
            error: "Service temporarily unavailable",
            message: err.message 
        });
    }
}
module.exports = userMiddleware;
