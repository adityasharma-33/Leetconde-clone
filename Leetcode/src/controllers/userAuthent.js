const User = require('../models/user');
const validate = require('../utils/validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const loginuser = require('../utils/loginuser');
const Submission = require('../models/submission')
const redisClient = require('../config/redis');

const register = async(req,res)=>{
    try{
        validate(req.body);
        const {firstName,email_Id,password} = req.body
        req.body.password = await bcrypt.hash(password,10);
        req.body.role = 'user'
      
      const user =   await User.create(req.body);
         const token =  jwt.sign({_id:user._id ,email_Id, role:'user'},process.env.JWT_KEY,{expiresIn:60*60})
         const reply = {
    firstName : user.firstName,
    email_Id : user.email_Id,
    _id : user._id,
    role : user.role
         }
        //  this operation delete or remove token from fronted or browser after 1 hour(60*60*1000)
       res.cookie('token',token,{maxAge:60*60*1000})
       res.status(201).json({
        user:reply,
        message:"Register succesfully",
       })
    }
    catch(err){
        res.status(400).send("Error"+err);
    }
}



const login = async(req,res)=>{
try{
const {email_Id,password} = req.body;
if(!email_Id){
    throw new Error("invalid credentials")
}
if(!password){
    throw new Error("invalid credentials");
}
const user = await User.findOne({email_Id});
const match =  await bcrypt.compare(password,user.password);
if(!match){
        throw new Error("invalid credentials");
}
const reply = {
    firstName : user.firstName,
    email_Id : user.email_Id,
    _id : user._id,
     role : user.role
}
         const token =  jwt.sign({_id:user._id ,email_Id,role:user.role},process.env.JWT_KEY,{expiresIn:60*60})
        //  this operation delete or remove token from fronted or browser after 1 hour(60*60*1000)
       res.cookie('token',token,{maxAge:60*60*1000})
       res.status(201).json({
        user:reply,
        message:"Login succesfully",
       })
}
catch(err){
    res.status(401).send("Error",err);
}
    
}



const logout = async(req,res)=>{
    try{
        const {token} = req.cookies;
        const payload = jwt.decode(token);
        await redisClient.set(`token :${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);
        res.cookie("token",null,{expires:new Date(Date.now())});
        res.send("logged out succesfully");
    }
    catch(err){
        res.status(401).send("Error",err);
    }
}

const adminRegister = async(req,res)=>{
     try{
        validate(req.body);
        const {firstName,email_Id,password} = req.body
        req.body.password = await bcrypt.hash(password,10);
        req.body.role = 'admin'
      
      const user =   await User.create(req.body);
         const token =  jwt.sign({_id:user._id ,email_Id, role:'admin'},process.env.JWT_KEY,{expiresIn:60*60})
        //  this operation delete or remove token from fronted or browser after 1 hour(60*60*1000)
       res.cookie('token',token,{maxAge:60*60*1000})
       res.status(201).send("user register succesfully")
    }
    catch(err){
        res.status(400).send("Error"+err);
    }
}

const deleteProfile = async(req,res)=>{
    try{
        const userId = req.result._id;
        await User.findByIdAndDelete(userId);
        await Submission.deleteMany({userId});
        res.status(200).send("Profile Delete successfully");
    }
    catch(err){
        res.status(500).send("Internal server error")
    }
}

module.exports = {register,login,logout,adminRegister,deleteProfile};