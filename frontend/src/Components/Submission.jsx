// import { useEffect, useState } from "react";
// import axiosClient from "../utils/axiosClient";

// function Submission({pid}){
//     const [SubData,setSubData] = useState([]);
//     const [loading,setLoading] = useState(false);
//     const [error,setError] = useState(null);
//     const [open,setOpen] = useState(false);

//     useEffect(()=>{
//         const fetchSubproblem = async()=>{
//             setLoading(true);
//             try{
//                  const response = await axiosClient.get(`/problem/submittedProblem/${pid}`);
//         setSubData(response.data);
//             }
//             catch(err){
//                 console.log("unable to get data form DataBase",err);
//                 setError(err);
//             }
//             finally{
//                 setLoading(false)
//             }
           
//         } 
//         fetchSubproblem();
//     },[pid]);

// const getStatusColor = (status)=>{
// if(status == 'accepted'){
//     return 'bg-green-500'
// }
// else if(status === 'pending'){
//     return 'bg-yellow-400'
// }
// else{
//     return 'bg-red-400'
// }
//     }

//     if(!loading && SubData.length === 0){
//        return(
//         <div>
//             <p className="text-base font-gray-400">your submission history will appear here</p>
//         </div>
//        )
//     }
//     const array = ['#','Status','Runtime','Memory','Test Cases','Submitted','Actions'];
//     return(
//         <>
//         <div className="container mx-auto relative" >
//             {/* heading -->  */}

//             <div className="flex justify-center">
//                  <h2 className="text-2xl font-bold text-gray-400">Submission History</h2>
//             </div>

//             {/* table content -->  */}

//             <div className=" mt-5">
//   <table className={`table`}>
//     {/* head */}
//     <thead>
//       <tr>
//       {
//         array.map((data)=>(
//             <th key={data}>{data}</th>
//         ))
//       }
     
//       </tr>
//     </thead>
//     <tbody>
//   {
//     SubData.map((data,index)=>(
//         <>
//         <tr>
//         <th>{index+1}</th>
//         <td>
//             <button className={`py-1 px-4 rounded-2xl ${getStatusColor(data?.status)} text-black`}>{data?.status}</button>
//             </td>
//         <td>{`${data?.runtime}sec`}</td>
//         <td>
//   {data.memory < 1024 
//     ? <span>{data.memory} KB</span>
//     : <span>{(data.memory / 1024).toFixed(2)} MB</span>
//   }
// </td>
//         <td>{`${data?.testCasesPassed}/${data?.testCasesTotal}`}</td>
//         <td>{new Date(data?.createdAt).toLocaleString("en-US")}</td>
//         <td>
//             <button className="btn">Code</button>
//         </td>
//         </tr>
      
//         </>
//     ))
//   }
//     </tbody>
//   </table>
// </div>
           
         

//         </div>
//         </>
//     )
// }
// export default Submission;
import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

function Submission({ pid }) {
  const [SubData, setSubData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubproblem = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get(
          `/problem/submittedProblem/${pid}`
        );
        // Ensure it's always an array
        setSubData(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Unable to get data from Database", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    if (pid) {
      fetchSubproblem();
    }
  }, [pid]);

  const getStatusColor = (status) => {
    if (status === "accepted") return "bg-green-500";
    if (status === "pending") return "bg-yellow-400";
    return "bg-red-400";
  };

  // ✅ Loading state
  if (loading) {
    return <p className="text-gray-400">Loading submissions...</p>;
  }

  // ✅ Error state
  if (error) {
    return <p className="text-red-500">Failed to load submissions</p>;
  }

  // ✅ Empty state
  if (!loading && SubData.length === 0) {
    return (
      <div>
        <p className="text-base text-gray-400">
          Your submission history will appear here
        </p>
      </div>
    );
  }

  const headers = [
    "#",
    "Status",
    "Runtime",
    "Memory",
    "Test Cases",
    "Submitted",
    "Actions",
  ];

  return (
    <div className="container mx-auto relative">
      {/* heading */}
      <div className="flex justify-center">
        <h2 className="text-2xl font-bold text-gray-400">Submission History</h2>
      </div>

      {/* table */}
      <div className="mt-5 overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              {headers.map((head) => (
                <th key={head}>{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SubData.map((data, index) => (
              <tr key={data?._id || index}>
                <th>{index + 1}</th>
                <td>
                  <button
                    className={`py-1 px-4 rounded-2xl ${getStatusColor(
                      data?.status
                    )} text-black`}
                  >
                    {data?.status || "Unknown"}
                  </button>
                </td>
                <td>{data?.runtime ? `${data.runtime} sec` : "N/A"}</td>
                <td>
                  {data?.memory
                    ? data.memory < 1024
                      ? `${data.memory} KB`
                      : `${(data.memory / 1024).toFixed(2)} MB`
                    : "N/A"}
                </td>
                <td>
                  {data?.testCasesPassed !== undefined &&
                  data?.testCasesTotal !== undefined
                    ? `${data.testCasesPassed}/${data.testCasesTotal}`
                    : "N/A"}
                </td>
                <td>
                  {data?.createdAt
                    ? new Date(data.createdAt).toLocaleString("en-US")
                    : "N/A"}
                </td>
                <td>
                  <button className="btn">Code</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Submission;
