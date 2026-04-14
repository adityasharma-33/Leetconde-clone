import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { Routes, Route, Navigate, NavLink } from "react-router";
import { checkAuth } from "./Authslice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Adminpanel from "./pages/Adminpanel";
import Problempage from "./pages/Problempage";
import DeleteProblem from "./Components/DleteProblem";
import AdminCreate from "./Components/AdminCreate";
import Adminvideo from "./Components/Adminvideo";
import Adminupload from "./Components/Adminupload";


function App(){
  const dispatch = useDispatch();
  const { isAuthenticated, loading, user } = useSelector((state)=>state.auth);
  
  useEffect(()=>{
    dispatch(checkAuth())
      .unwrap()
      .then(user => {
        // console.log("Authentication successful");
      })
      .catch(error => {
      
        // console.log("Authentication check:", error.message);
      });
  },[dispatch]);
// console.log(isAuthenticated);
// console.log(user);
  return(
    <>
    <Routes>
      
      <Route path="/" element={isAuthenticated ? <HomePage/> : <Navigate to={'/login'}/>}></Route>
      <Route path="/login" element={isAuthenticated ? <Navigate to={'/'}/> : <LoginPage/>}></Route>
      <Route path="/register" element={isAuthenticated ? <Navigate to={'/'}/> : <RegisterPage/>}></Route>
      <Route path="/admin" element={isAuthenticated && user.role == 'admin' ? <Adminpanel/> : <Navigate to = {'/'}></Navigate>}></Route>
      <Route path="/problemById/:problemId" element={<Problempage/>}></Route>
       <Route path="/adminpanel" element={ isAuthenticated && user.role == 'admin' ?<AdminCreate/> : <Navigate to={'/'}/>}></Route>
      <Route path="/admin/delete" element={ isAuthenticated && user.role === 'admin' ? <DeleteProblem></DeleteProblem> : <Navigate to={'/'}></Navigate>}></Route>
      <Route path="/admin/video" element={isAuthenticated && user.role === 'admin' ? <Adminvideo/> : <Navigate to={'/'}/>}></Route>
      <Route path="/admin/upload/:problemId" element={isAuthenticated && user.role === 'admin'?<Adminupload/> : <Navigate to={'/'}/>}></Route>
    </Routes>
    </>
  )
}
export default App