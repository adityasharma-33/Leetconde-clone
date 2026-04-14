import axios from "axios";
import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { NavLink, useParams } from "react-router";
import { reactHooksModule } from "@reduxjs/toolkit/query/react";
import { th, tr } from "zod/locales";

function Adminvideo(){
    const [problem ,setProblem] = useState([]);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);
    // const {id} = useParams();
    useEffect(()=>{
        const fetchProblem = async()=>{
            try{
                setLoading(true);
    const response = await axiosClient.get('/problem/getAllProblem');
    setProblem(response.data);
    setLoading(false);
            }
            catch(error){
                setError('failed to fetch problem');
                console.log(error);
            }
            finally{
                setLoading(false);
            }
        

        }
        fetchProblem();
    },[]);
    const handleDelete = async(id)=>{
if(!window.confirm('Are you sure you want to delete this problem?')) return;
try{
await axiosClient.delete(`/video/delete/${id}`);
setProblem(problem.filter(data => data._id !== id ));
}
catch(err){
setError(err?.response?.data?.error);
console.log(err);
}
    }

    if(error != null){
        return(
            <div className=" p-4 bg-red-600 text-black"> {error}</div>
        )
    }
    
    return(
        <>
        <div className="container mx-auto">
            <div className=" mt-5">
                <h2 className="text-2xl font-bold">Video Upload and Delete</h2>
            </div>
            {/* table part -->  */}

<div className="overflow-x-auto mt-5">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>#</th>
        <th>Title</th>
        <th>Difficulty</th>
        <th>Tags</th>
        <th>Action-1</th>
        <th>Action-2</th>
      </tr>
    </thead>
    <tbody>
    {
        problem.map((data,index)=>(
           
                 <tr key={data.title}>
            <th>{index+1}</th>
            <td className="text-base">{data?.title}</td>
            <td>
                <button className={`btn ${data?.difficulty === 'easy' ? 'btn-accent' : data?.difficulty === 'medium' ? 'btn-warning' : 'btn-error' }`}>{data?.difficulty}</button>
            </td>
            <td>
                {data?.tags}
                </td>

                <td>
                    <NavLink to={`/admin/upload/${data._id}`} className="btn btn-info">upload</NavLink>
                </td>

            <td>
                <button className="btn  bg-red-700 text-black active:bg-red-500" onClick={()=>handleDelete(data._id)}>Delete</button>
            </td>
            </tr>
        
        ))
    }
    </tbody>
  </table>
</div>

        </div>
        </>
    )
}
export default Adminvideo;