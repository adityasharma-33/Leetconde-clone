const validator = require("validator");
const loginuser = ({emailId,password})=>{
if(!emailId){
    throw new Error("please enter your email_Id")
}
else if(!password){
    throw new Error("please enter your password")
}
else if(!validator.isEmail(emailId)){
    throw new Error("invald cradintials")
}
return true;
}

module.exports = loginuser;

