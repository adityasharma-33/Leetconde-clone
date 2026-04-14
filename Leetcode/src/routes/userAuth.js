const express = require('express');
const authRouter = express.Router();
const {register,login,logout,adminRegister,deleteProfile}  = require('../controllers/userAuthent');
const userMiddleware = require('../middleware/userMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware')
// Register
authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',userMiddleware,logout);
// authRouter.get('getprofile',getprofile);
authRouter.post('/admin/register',adminMiddleware,adminRegister);
authRouter.delete('/deleteProfile',userMiddleware,deleteProfile);
authRouter.get('/check',userMiddleware,(req,res)=>{
    
    const reply = {
    firstName : req.result.firstName,
    email_Id : req.result.email_Id,
    _id : req.result._id,
     role:req.result.role,
    }
    console.log(reply);
    res.status(200).json({
        user:reply,
        message :"Valid User",
    })
})



module.exports = authRouter;
