import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { registerUser } from "../Authslice";
import { z } from 'zod';
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";

const registerSchema = z.object({
  firstName : z.string().min(3,"name should be contain atleast 3 character").max(20,"firstName length should be less than 20"),
  email_Id : z.string().email("Invalid Email"),
  password : z.string().min(8,"password should be contain 8 char")

})

function RegisterPage(){
  const dispatch = useDispatch();
const navigate = useNavigate();
const [showPassword,setShowPassword] = useState(false);
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({resolver : zodResolver(registerSchema)});
const onSubmit = (data)=>{
dispatch(registerUser(data));
}
const {isAuthenticated,loading,error} = useSelector((state)=> state.auth);

useEffect(()=>{
  if(isAuthenticated){
    navigate('/');
  }
},[isAuthenticated,navigate]);
  return(
    <>
    <div className="min-h-screen flex justify-center items-center bg-base-200">
<div className="card w-96 bg-base-100 shadow-xl mx-4">
<div className="card-body">
  <h2 className="card-title text-xl sm:text-3xl justify-center">LeetCode</h2>
  <form onSubmit={handleSubmit(onSubmit)}>
    <div className="form-control">
      <label className="label mb-1">
        <span className="label-text">First Name</span>
      </label>
      <input type="text" placeholder="John" className={`input input-bordered ${errors.firstName && 'input-error'}`} {...register('firstName')}/>
      {errors.firstName && (<span className="text-error">{errors.firstName.message}</span>)}
    </div>

        <div className="form-control mt-4">
      <label className="label mb-1">
        <span className="label-text">Email</span>
      </label>
      <input type="text" placeholder="John@gmail.com" className={`input input-bordered ${errors.firstName && 'input-error'}`} {...register('email_Id')}/>
      {errors.email_Id && (<span className="text-error">{errors.email_Id.message}</span>)}
    </div>

     <div className="form-control mt-4">
      <label className="label mb-1">
        <span className="label-text">Password</span>
      </label>
      <div className="relative">
        <input type={showPassword ? "text" : "password"} placeholder="John" className={`input input-bordered ${errors.firstName && 'input-error'}`} {...register('password')}/>
        <button type="button"
         className="absolute top-1/2 right-5 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
        onClick={()=> setShowPassword(!showPassword)}>
      {
        showPassword ?
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
     viewBox="0 0 24 24" fill="none" stroke="currentColor" 
     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M1 12s4.5-7 11-7 11 7 11 7-4.5 7-11 7S1 12 1 12z"/>
  <circle cx="12" cy="12" r="3.2"/>
</svg>
: 
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
     viewBox="0 0 24 24" fill="none" stroke="currentColor" 
     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M1 12s4.5-7 11-7 11 7 11 7-4.5 7-11 7S1 12 1 12z"/>
  <circle cx="12" cy="12" r="3.2"/>
  <line x1="3.5" y1="3.5" x2="20.5" y2="20.5"/>
</svg>


      }
        </button>
      </div>
      
      {errors.password && (<span className="text-error">{errors.password.message}</span>)}
    </div>

    <div className=" form-control mt-5 flex justify-center">
      <button className={`btn btn-primary ${loading ? "loading" : ''}`} type="submit" 
      disabled={loading}>Sign-up</button>
    </div>
    <div className='text-center mt-6'>
                <p className='text-sm'>Alerady have an accout?{''}
                  <NavLink to="/login" className="link link-primary">
                Login
                </NavLink>
                
                </p>
                
               </div>
    
  </form>
</div>
</div>
    </div>
    </>
  )
}
export default RegisterPage