const validator =  require('validator')
const validate = (data)=>{
const mandatoryFeild = ["firstName","email_Id","password"];
const isAllowed = mandatoryFeild.every((k)=> Object.keys(data).includes(k))
if(!isAllowed){
    throw new Error("field is messing");
}
if(!validator.isEmail(data.email_Id)){
    throw new Error("Invalid email")
}
if(!validator.isStrongPassword(data.password)){
    throw new Error("weak password");
}
}
module.exports = validate;