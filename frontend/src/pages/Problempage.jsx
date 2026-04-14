import { Editor } from "@monaco-editor/react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import axiosClient from "../utils/axiosClient";
import button from "daisyui/components/button";
import Submission from "../Components/Submission";
import ChatTab from "../Components/ChatTab";
import Editorial from "../Components/Editorila";
function Problempage(){
  const [problem,setProblem] = useState(null);  
  const [selectedLanguage,setSelectedLanguage] = useState('javascript'); 
  const [activeLeftTab,setActiceLeftTab] = useState('description');
  const [activeRightTab,setActiveRightTab] = useState('code');
  const [code,setCode] = useState('');
  const [loading,setLoading] = useState(false);
  const [runResult,setRunResult] = useState(null);
  const [submitResult,setSubmitResult] = useState(null);
 let {problemId} = useParams();
 
  const editorRef = useRef(null);
  useEffect(()=>{
    const fetchProblem = async()=>{
      try{
        const response = await axiosClient.get(`/problem/problemById/${problemId}`);
        setProblem(response.data);
      }
      catch(error){
        console.log('Error fetching problem:',error);
      }
    }
    fetchProblem();
  },[problemId]);


const getDifficultyColor = (diff)=>{
  switch(diff){
    case 'easy':return 'text-green-500'
    case 'medium':return 'text-yellow-500'
    case 'hard':return 'text-red-500'
    default : return 'text-gray-200'
  }
}


  function handleEditorDidMount(editor) {
  
    editorRef.current = editor
  
  }

  function showValue() {
    console.log("hello world");
    alert(editorRef.current.getValue())
  }
  function handleLanguageChange(lang){
    setSelectedLanguage(lang)
  }

    const getLanguageForMonaco = (lang) => {
    switch (lang) {
      case 'javascript': return 'javascript';
      case 'java': return 'java';
      case 'C++': return 'cpp';
      default: return 'javascript';
    }
  };
   const handleEditorChange = (value) => {
    setCode(value || '');
  };

 
const handlerun = async () => {
  setLoading(true);
  setRunResult(null);
  try {
    const response = await axiosClient.post(`/submission/run/${problemId}`, {
      code,
      language: selectedLanguage,
    });
    setRunResult(response.data);
    setLoading(false);
    // Don't change the left tab; maybe just switch right tab to 'testcase'
    setActiveRightTab('testcase');
  } catch (error) {
    console.error('Error running code:', error);
    setRunResult({
      success: false,
      error: 'Internal server error',
    });
    setLoading(false);
    setActiveRightTab('testcase');
  }
};

const handlesubmit = async()=>{
    setLoading(true);
    setSubmitResult(null);
  try{
    const response = await axiosClient.post(`/submission/submit/${problemId}`,{
      code : code,
      language : selectedLanguage
    })
    setSubmitResult(response.data);
    setLoading(false)
    setActiveRightTab('result');
  }
  catch(error){
console.error('Error submitting code:', error);
      setSubmitResult(null);
      setLoading(false);
      setActiveRightTab('result');
  }
}
 useEffect(() => {
    if (problem) {
      const initialCode = problem.startCode.find(sc => sc.language === selectedLanguage)?.initialCode || '';
      setCode(initialCode);
    }
  }, [selectedLanguage, problem]);
  return (
    <>
     <div className="h-screen flex bg-base-100">

      {/* Left pannel -->  */}
    <div className="flex flex-col w-1/2 border-r border-base-300 h-[100%] overflow-y-auto">

    <div className="tabs tabs-border  bg-base-200 px-4">
      <button className={`tab ${activeLeftTab === 'description' ? 'tab-active' : ''}`}
      onClick={()=> setActiceLeftTab('description')}
      >Description</button>
    <button className={`tab ${activeLeftTab === 'editorial' ? 'tab-active' : ''}`}
    onClick={()=>setActiceLeftTab('editorial')}
    >Editorial</button>
    <button className={`tab ${activeLeftTab === 'solution' ? 'tab-active' : ''}`}
    onClick={()=>setActiceLeftTab('solution')}
    >Solutions</button>
    <button className={`tab ${activeLeftTab === 'submissions' ? 'tab-active' : ''}`}
    onClick={()=>setActiceLeftTab('submissions')}
    >Submissions</button>
    <button className={`tab ${activeLeftTab === 'chatai' ? 'tab-active' : ''}`} 
    onClick={()=>setActiceLeftTab('chatai')}>
      ChatAI
    </button>
    </div>
    {/* left content--> */}

   <div className="flex-1 overflow-auto-y p-2">
    { problem &&(
      <>
      {activeLeftTab === 'description' && (
        <div className="mt-4">

          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-white">{problem?.title}</h1>
            <div className={`badge badge-outline ${getDifficultyColor(problem?.difficulty)}`}>
              {problem?.difficulty.charAt(0).toUpperCase() + problem?.difficulty.slice(1)}
            </div>
             <div className="badge badge-primary">{problem?.tags}</div>
          </div>

          <div className="mt-5 text-base font-semibold">
            {problem?.description}
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold">Exmaple</h2>
            <div className="mt-4">
              {
                problem?.visibleTestCases.map((data,index)=>(
                  <div key={index} className="bg-base-200 p-4 rounded-lg mt-4">
                    <div className="text-base font-semibold">{`Example${index+1}:`}</div>
                    <div className="text-base font-semibold">{`Input : ${data.input}`}</div>
                    <div className="text-base font-semibold">{`Output : ${data.output}`}</div>
                    <div className="text-base font-semibold">{`Explanation : ${data.explanation}`}</div>
                  </div>
                ))
              }
            </div>
          </div>

        </div>
      )}

      {
        activeLeftTab === 'editorial' &&(
          <div>
            <h2 className="text-xl font-bold">Editorial</h2>
            <div className="mt-4 text-base ">
             {
              <Editorial problem={problem}/>
             }
            </div>
          </div>
        )
      }
      {
        activeLeftTab === 'solution' &&(
          <div >
            <h2 className="text-xl font-bold">Solution</h2>
            {
              problem?.referenceSolution.map((solution,index)=>(
                <div className="mt-4 border border-base-300 rounded-xl">

                  <div className="bg-base-200 px-4 py-2 rounded-t-lg">
                     <h2 className="text-base font-semibold bg-">{problem?.title}--{solution?.language}</h2>
                  </div>

                  <div className="p-4 bg-base-300">
                     <pre className="bg-base-300 p-4 rounded text-sm overflow-x-auto">
                            <code>{solution?.completeCode}</code>
                          </pre>
                  </div>
                 
                </div>
              ))
            }
          </div>
        )
      }

      {
        activeLeftTab === 'submissions' && (
          <div>
                  <h2 className="text-xl font-bold mb-4">My Submissions</h2>
                  <div>
                  {
                    <Submission pid={problemId}/>
                  }
                   </div>
                </div>
        )
      }

      {
        activeLeftTab === 'chatai' && (
          <div>
             <h2 className="text-xl font-bold mb-4" >Chat with AI</h2>
               {/* <div className="mt-4 text-base ">
              Let's start chat with AI😊
            </div> */}
            <div className="mt-4">
              {
                <ChatTab problem={problem}/>
              }
            </div>
            
           
          </div>
        )
      }
       

  
       

      </>
    )}
  </div>
   
    </div>

      {/* Right pannel -->  */}
<div className="w-1/2 h-screen flex flex-col">
  {/* uppersection (tabs) */}
  <div className="tabs tabs-border flex gap-2 bg-base-200 px-4">
    <button
      onClick={() => setActiveRightTab('code')}
      className={`tab ${activeRightTab === 'code' ? 'tab-active' : ''}`}
    >
      code
    </button>
    <button
      onClick={() => setActiveRightTab('testcase')}
      className={`tab ${activeRightTab === 'testcase' ? 'tab-active' : ''}`}
    >
      Testcase
    </button>
    <button
      onClick={() => setActiveRightTab('result')}
      className={`tab ${activeRightTab === 'result' ? 'tab-active' : ''}`}
    >
      Result
    </button>
  </div>

  {/* rightcontent */}
  <div className="flex-1 flex flex-col">
    {activeRightTab === 'code' && (
      <div className="flex-1 flex flex-col">
        {/* language selector */}
        <div className="flex gap-4 p-4">
          {['javascript', 'java', 'cpp'].map((lang) => (
            <button
              className={`btn btn-sm ${
                selectedLanguage === lang ? 'btn-primary' : 'btn-ghost'
              }`}
              onClick={() => handleLanguageChange(lang)}
              key={lang}
            >
              {lang === 'javascript'
                ? 'JavaScript'
                : lang === 'java'
                ? 'Java'
                : 'C++'}
            </button>
          ))}
        </div>

        {/* Monaco Editor */}
        <div className="flex-1 ">
          <Editor
            height="98%"
            language={getLanguageForMonaco(selectedLanguage)}
            value={code}
            onChange={handleEditorChange}
            onMount={handleEditorDidMount}
            theme="vs-dark"
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              insertSpaces: true,
              wordWrap: 'on',
              lineNumbers: 'on',
              glyphMargin: false,
              folding: true,
              lineDecorationsWidth: 10,
              lineNumbersMinChars: 3,
              renderLineHighlight: 'line',
              selectOnLineNumbers: true,
              roundedSelection: false,
              readOnly: false,
              cursorStyle: 'line',
              mouseWheelZoom: true,
            }}
          />
        </div>

       <div className="p-4 border-t border-base-300 flex justify-end gap-5">

        <button className="btn  btn-primary"
        onClick={handlerun}>
          run
        </button>

        <button className={`btn btn-outline btn-sm ${loading ? 'loading' : ''}`}
        onClick={handlesubmit}>
          submit
        </button>

       </div>

        
      </div>
    )}

     {activeRightTab === 'testcase' && (
            <div className="flex-1 p-4 overflow-y-auto">
              <h3 className="font-semibold mb-4">Test Results</h3>
              {runResult ? (
                <div className={`alert ${runResult.success ? 'alert-success' : 'alert-error'} mb-4`}>
                  <div>
                    {runResult.success ? (
                      <div>
                        <h4 className="font-bold">✅ All test cases passed!</h4>
                        <p className="text-sm mt-2">Runtime: {runResult.runtime+" sec"}</p>
                        <p className="text-sm">Memory: {runResult.memory+" KB"}</p>
                        
                        <div className="mt-4 space-y-2">
                          {runResult.testCases.map((tc, i) => (
                            <div key={i} className="bg-base-100 p-3 rounded text-xs">
                              <div className="font-mono">
                                <div><strong>Input:</strong> {tc.stdin}</div>
                                <div><strong>Expected:</strong> {tc.expected_output}</div>
                                <div><strong>Output:</strong> {tc.stdout}</div>
                                <div className={'text-green-600'}>
                                  {'✓ Passed'}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h4 className="font-bold">❌ Error</h4>
                        <div className="mt-4 space-y-2">
                          {runResult.testCases.map((tc, i) => (
                            <div key={i} className="bg-base-100 p-3 rounded text-xs">
                              <div className="font-mono">
                                <div><strong>Input:</strong> {tc.stdin}</div>
                                <div><strong>Expected:</strong> {tc.expected_output}</div>
                                <div><strong>Output:</strong> {tc.stdout}</div>
                                <div className={tc.status_id==3 ? 'text-green-600' : 'text-red-600'}>
                                  {tc.status_id==3 ? '✓ Passed' : '✗ Failed'}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-gray-500">
                  Click "Run" to test your code with the example test cases.
                </div>
              )}
            </div>
          )}
 {activeRightTab === 'result' && (
            <div className="flex-1 p-4 overflow-y-auto">
              <h3 className="font-semibold mb-4">Submission Result</h3>
              {submitResult ? (
                <div className={`alert ${submitResult.accepted ? 'alert-success' : 'alert-error'}`}>
                  <div>
                    {submitResult.accepted ? (
                      <div>
                        <h4 className="font-bold text-lg">🎉 Accepted</h4>
                        <div className="mt-4 space-y-2">
                          <p>Test Cases Passed: {submitResult.passedTestCases}/{submitResult.totalTestCases}</p>
                          <p>Runtime: {submitResult.runtime + " sec"}</p>
                          <p>Memory: {submitResult.memory + "KB"} </p>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h4 className="font-bold text-lg">❌ {submitResult.error}</h4>
                        <div className="mt-4 space-y-2">
                          <p>Test Cases Passed: {submitResult.passedTestCases}/{submitResult.totalTestCases}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-gray-500">
                  Click "Submit" to submit your solution for evaluation.
                </div>
              )}
            </div>
          )}




  </div>
</div>








{/* end-->  */}
     </div>
    </>
  );
    
}
export default Problempage;
