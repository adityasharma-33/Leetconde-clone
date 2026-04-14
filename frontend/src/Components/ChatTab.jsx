// import { useEffect, useRef, useState } from "react";
// import { useForm } from "react-hook-form";
// import { Send } from 'lucide-react';
// import axiosClient from "../utils/axiosClient";
// function ChatTab(){
//       const [message, setMessage] = useState([
//         { role: 'model', parts:[{text: "Hi, How are you"}]},
//         { role: 'user', parts:[{text: "I am Good"}]}
//     ]);
//      const { register, handleSubmit, reset,formState: {errors}} = useForm();
//      const messageEndRef = useRef()
     
//      const onSubmit = async(data)=>{
//         setMessage((prev)=> [...prev,{role : 'user', parts : [{text : data.Query}]}])
//         reset();
//         try{
//           const response = await axiosClient.post("/ai/chat",{
//             msg : message
//           })
//           setMessage((prev)=> [...prev,{role : 'model', parts : [{text : response.data}]}]);
//           console.log(message);
          
//         }catch(err){
//           console.log("API Error:",err);
//           setMessage((prev)=> [...prev,{role : 'model',parts : [{text : "Sory, I encountered an error"}]}]);
//         }
       
//      }
//      useEffect(()=>{
//        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
//      },[message]);
//     return(
//         <>
//        <div className="flex flex-col h-screen  max-h-[80vh] min-h-[500px]">
//         {/* chat part -->  */}
//         <div className="flex-1 overflow-y-auto">
//             {
//                 message.map((data,index)=>(
//                     <div 
//                     key={index}
//                     className={`chat ${data?.role === 'user' ? 'chat-start' : 'chat-end'}`}>
//                         <div className="chat-bubble bg-base-200 text-base-content">
//                             {data?.parts[0]?.text}
//                         </div>
//                     </div>
//                 ))
//             }
//            <div ref={messageEndRef}/>

// {/* <div className="chat chat-start">
//   <div className="chat-bubble">
//     It's over Anakin,
//     <br />
//     I have the high ground.
//   </div>
// </div>
// <div className="chat chat-end">
//   <div className="chat-bubble">You underestimate my power!</div>
// </div> */}

//         </div>
//         <hr />
// <div className=" mt-5 flex justify-center ">
//   <form onSubmit={handleSubmit(onSubmit)}  className="w-full flex justify-center items-center gap-4">
//     <input
//       {...register("Query",{required:true,minLength:2})}
//       placeholder="Ask me anything"
//       className="input input-bordered w-[60%]"
//     />
//     <button type="submit" className="btn btn-ghost"
//     disabled={errors.Query}>
//  <Send />
//     </button>
    
//   </form>
// </div>

           

        
        
//        </div>
//         </>
//     )
// }
// export default ChatTab;
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import axiosClient from "../utils/axiosClient";

function ChatTab({problem}) {
  const [message, setMessage] = useState([
    { role: "model", parts: [{ text: "Hi, How are you?" }] },
    { role: "user", parts: [{ text: "I am Good" }] },
  ]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const messageEndRef = useRef();

  const onSubmit = async (data) => {
    const newMessages = [
      ...message,
      { role: "user", parts: [{ text: data.Query }] },
    ];
    setMessage(newMessages);
    reset();

    try {
      const response = await axiosClient.post("/ai/chat", {
        msg: newMessages,
        title : problem.title,
        description : problem.description,
        testCases: problem.visibleTestCases,
        startCode:problem.startCode
      });

      setMessage((prev) => [
        ...prev,
        { role: "model", parts: [{ text: response.data }] },
      ]);
    } catch (err) {
      console.log("API Error:", err);
      setMessage((prev) => [
        ...prev,
        { role: "model", parts: [{ text: "Sorry, I encountered an error." }] },
      ]);
    }
  };

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  return (
    <div className="flex flex-col h-screen max-h-[80vh] min-h-[500px]">
      {/* Chat Part */}
      <div className="flex-1 overflow-y-auto">
        {message.map((data, index) => (
          <div
            key={index}
            className={`chat ${
              data?.role === "user" ? "chat-end" : "chat-start"
            }`}
          >
            <div className="chat-bubble bg-base-200 text-base-content">
              {data?.parts[0]?.text}
            </div>
          </div>
        ))}
        <div ref={messageEndRef} />
      </div>

      <hr />

      {/* Input Box */}
      <div className="mt-5 flex justify-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex justify-center items-center gap-4"
        >
          <input
            {...register("Query", { required: true, minLength: 2 })}
            placeholder="Ask me anything"
            className="input input-bordered w-[60%]"
          />
          <button type="submit" className="btn btn-ghost" disabled={errors.Query}>
            <Send />
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatTab;

