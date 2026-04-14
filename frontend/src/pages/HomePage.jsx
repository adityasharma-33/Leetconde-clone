import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router";
import { logoutUser } from "../Authslice";
import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
function Homepage(){
  const dispatch = useDispatch();
  const {user} = useSelector((state)=> state.auth);
  const [Allproblem,SetAllproblem] = useState([]);
  const [Solvedproblem,SetSolvedproblem] = useState([]);
  const [fillter,setFillter] = useState({
     difficulty: 'all',
    tags: 'all',
    status: 'all' 
  })

  function handlelogout(){
dispatch(logoutUser());
  }

  useEffect(()=>{

 const FetchAllproblem = async()=>{
  try{
const {data} = await axiosClient.get('/problem/getAllProblem');
SetAllproblem(data);
  }
  catch(error){
     console.error('Error fetching solved problems:', error);
  }

 }
 const FetchSolvedproblem = async()=>{
  try{
const {data} = await axiosClient.get('/problem/ProblemSolvedByUser');
SetSolvedproblem(data);
  }
  catch(error){
     console.error('Error fetching solved problems:', error);
  }
 }
 FetchAllproblem();
 if(user)FetchSolvedproblem();
  },[user])
const fillterPoblem = Allproblem.filter(problem =>{
  const difficulty = fillter.difficulty === 'all' || problem.difficulty === fillter.difficulty;
  const tagMatch = fillter.tags === 'all' || problem.tags === fillter.tags
  const statusMatch = fillter.status === 'all' || 
  Solvedproblem.some(sp => sp._id === problem._id);

  return difficulty && tagMatch && statusMatch
})
  return (
    <>
<div className="min-h-screen bg-base-200">
{/* Navigation bar-->  */}
<nav className="navbar bg-base-100 shadow-lg px-4 py-4">
<div className="flex-1">
<NavLink to="/" className="btn btn-ghost text-xl">
Leetcode
</NavLink>
</div>

<div className="dropdown dropdown-end">
  <button tabIndex={0} className="btn btn-ghost text-base">
  {user?.firstName}
  </button>
<ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
<li><button onClick={handlelogout}>Logout</button></li>
{ user?.role == 'admin' &&<li><NavLink to="/admin">Admin</NavLink></li>}
</ul>
</div>

</nav>

{/* main content-->  */}
<div className="container mx-auto p-4 ">
{/* fillter-->  */}
<div className="flex mt-8 gap-4  justify-center">
  <select className="select " value={fillter.status} onChange={(e)=> setFillter({...fillter,status:e.target.value})}>
  <option value="all">All Problem</option>
  <option value="solved">Solved Problem</option>
</select>

 <select className="select " value={fillter.difficulty} onChange={(e)=> setFillter({...fillter,difficulty:e.target.value})}>
  <option value="all">All Difficulties</option>
  <option value="easy">easy</option>
  <option value="medium">medium</option>
  <option value="hard">hard</option>
</select>

<select className="select " value={fillter.tags} onChange={(e)=> setFillter({...fillter,tags:e.target.value})}>
   <option value="all">All Tags</option>
  <option value="Array">Array</option>
  <option value="String">String</option>
  <option value="Linkedlist">Linkedlist</option>
  <option value="Stack">Stack</option>
</select>
</div>


        {/* problem-->  */}
        <div className="flex flex-col gap-8">

          {
            fillterPoblem.map((problem)=>(
            <div key={problem._id} className="card bg-base-100 shadow-xl mt-4">
              <div className="card-body">

                <div className="flex items-center justify-between">
                  <div>
                      <h2 className="card-title">
                    <NavLink to={`/problemById/${problem._id}`} className="hover:text-primary">
                    {problem.title}
                    </NavLink>
                  </h2>
                  </div>
                
                <div>
                   {Solvedproblem.some(sp => sp._id === problem._id) && (
                    <div className="badge badge-success gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Solved
                    </div>
                  )}
                </div>
                 
                </div>
                <div className="flex gap-2 items-center">
                  <button className={`text-base font-semibold text-black badge ${getDiffColor(problem.difficulty)} px-4 py-4`}>{problem.difficulty}</button>
                  <button className=" text-base font-semibold badge badge-info px-4 py-4">{problem.tags}</button>
                </div>

              </div>

            </div>
            ))
          }
          

        </div>


</div>

</div>
    </>
  )
}

const getDiffColor = (diff)=>{
  switch(diff.toLowerCase()){
    case 'easy' : return 'badge-success';
    case 'medium': return 'badge-warning';
    case 'hard': return 'badge-error';
    default: return 'badge-neutral';
  }
}

export default Homepage;


