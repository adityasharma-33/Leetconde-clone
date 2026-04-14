import { Plus } from "lucide-react";
import { Trash2 } from "lucide-react";
import { NavLink } from "react-router";
import { Video } from 'lucide-react';
function Adminpanel(){
    return(
        <>
        <div className="w-full h-full  bg-base-100">
            <div className="text-center mt-5">
                <h2 className="text-2xl font-bold">Admin Panel</h2>
                <p className="text-base font-semibold mt-2">Manage coding problems on your palteform</p>
            </div>
            
            {/* cards sections-->  */}
            <div className=" w-[70%] flex justify-center gap-10 container mx-auto mt-15 flex-wrap">
                {/* card-1-> */}
                <div className="card max-w-sm p-6 bg-base-200 rounded-2xl shadow-md 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-transform duration-300">
                    <div className="card-body space-y-2">
                        <div className="flex justify-center">
                            <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white shadow-md hover:bg-blue-600 transition">
                        <Plus size={24} />
                        </button>
                        </div>
                        
                        <div className="card-title flex flex-col text-center">
                            <p>Create Problem</p>
                            <p className="text-base font-light">Add a new coding problem to the plateform</p>
                        </div>
                        <div className="card-actions flex justify-center">
                              <NavLink to="/adminpanel" className="btn btn-accent">create Problem</NavLink>
                        </div>
                        
                    </div>

                </div>

                {/* card-2-> */}
                  <div className="card max-w-sm p-6 bg-base-200 rounded-2xl shadow-md 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-transform duration-300">
                    <div className="card-body space-y-2">
                        <div className="flex justify-center">
                            <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white shadow-md hover:bg-blue-600 transition">
                        <Plus size={24} />
                        </button>
                        </div>
                        
                        <div className="card-title flex flex-col text-center">
                            <p>Update Problem</p>
                            <p className="text-base font-light">Edit existing problem and details</p>
                        </div>
                        <div className="card-actions flex justify-center">
                            <button className="btn btn-accent">Update Problem</button>
                        </div>
                        
                    </div>

                </div>

                {/* card-3->  */}
                       <div className="card max-w-sm p-6 bg-base-200 rounded-2xl shadow-md 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-transform duration-300" >
                    <div className="card-body space-y-2">
                        <div className="flex justify-center">
                          <button className="p-4 rounded-full bg-red-100 hover:bg-red-200 transition">
      <Trash2 size={22} className="text-red-600" />
    </button>
                        </div>
                        
                        <div className="card-title flex flex-col text-center">
                            <p>Delete Problem</p>
                            <p className="text-base font-light">Remove Problems from  the plateform</p>
                        </div>
                        <div className="card-actions flex justify-center">
                            <NavLink to="/admin/delete" className="btn btn-accent">Delete Problem</NavLink>
                            {/* <button className="btn btn-accent">Delete Problem</button> */}
                        </div>
                        
                    </div>

                </div>
                 
                 {/* card-4 */}
                       <div className="card max-w-sm p-6 bg-base-200 rounded-2xl shadow-md 
                    hover:shadow-xl hover:-translate-y-2 
                    transition-transform duration-300" >
                    <div className="card-body space-y-2">
                        <div className="flex justify-center">
                          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white shadow-md hover:bg-blue-600 transition">
      <Video size={25} />
    </button>
                        </div>
                        
                        <div className="card-title flex flex-col text-center">
                            <p>Video Problem</p>
                            <p className="text-base font-light">Upload and Delete video to the plateform</p>
                        </div>
                        <div className="card-actions flex justify-center">
                            <NavLink to="/admin/video" className="btn btn-accent">Video Problem</NavLink>
                            {/* <button className="btn btn-accent">Delete Problem</button> */}
                        </div>
                        
                    </div>

                </div>

            </div>



        </div>
        </>
    )
}
export default Adminpanel;