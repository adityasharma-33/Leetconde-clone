const Problem = require('../models/problem');
const Submissions = require('../models/submission')
const {getLanguageById,submitBatch,submitToken} = require('../utils/problemUtility')
const submitCode= async(req,res)=>{
    try{
        const userId = req.result._id;
        const problemId = req.params.id;
        const {code,language} = req.body;
        if(!userId || !problemId || !code || !language){
            return res.status(400).send("some feild missing");
        }
if(language === 'cpp'){
    language = 'c++'
}

        const problem = await Problem.findById(problemId);
        // code ko DB me save karna
        const sumbmittedResult = await Submissions.create({
            userId,
            problemId,
            code,
            language,
            status:"pending",
            testCasesTotal : problem.visibleTestCases.length,
        })
        // Code ko check karna ki wo sare testcases pass kar raha h ki nahi  
         const languageID = getLanguageById(language);
          const submissions = problem.hiddenTestCases.map((testcase)=>({
                 source_code : code,
                language_id : languageID,
                stdin : testcase.input,
                expected_output : testcase.output,
            }))
             const submitResult = await submitBatch(submissions)
             const tokenResult = submitResult.map((value)=> value.token);
             const testResult = await submitToken(tokenResult);

            //  sumbmittedResult ko update karna
            let testCasesPassed = 0;
            let memory = 0;
            let runtime = 0;
            let status = "accepted"
            let errorMessage = null
            for(const test of testResult){
                if(test.status_id == 3){
                    testCasesPassed++;
                    runtime = runtime+parseFloat(test.time);
                    memory = Math.max(memory,test.memory);
                }
                else {
                    if(test.status_id == 4){
                        status = "error"
                        errorMessage = test.stderr
                    }
                    else{
                        status = "wrong";
                        errorMessage = test.stderr;
                    }
                }
            }
            // store the result in DB 
            sumbmittedResult.status = status,
            sumbmittedResult.memory = memory,
            sumbmittedResult.runtime = runtime,
            sumbmittedResult.errorMessage = errorMessage,
            sumbmittedResult.testCasesPassed = testCasesPassed,
            await sumbmittedResult.save();
         if(!req.result.problemSolved.includes(problemId)){
            req.result.problemSolved.push(problemId);
            await req.result.save();
         }
            const accepted = (status == 'accepted');
            res.status(201).json({
                accepted,
                totalTestCases : sumbmittedResult.testCasesTotal,
                passedTestCases : testCasesPassed,
                runtime,
                memory
            });

    }
    catch(err){
        res.status(500).send("Erro"+err.message);
    }
}
const runcode = async(req,res)=>{
     try{
        const userId = req.result._id;
        const problemId = req.params.id;
        const {code,language} = req.body;
        if(!userId || !problemId || !code || !language){
            return res.status(400).send("some feild missing");
        }
        const problem = await Problem.findById(problemId);
        if(language == 'cpp'){
            language = 'c++'
        }
        
        // Code ko check karna ki wo sare testcases pass kar raha h ki nahi  
         const languageID = getLanguageById(language);
          const submissions = problem.visibleTestCases.map((testcase)=>({
                 source_code : code,
                language_id : languageID,
                stdin : testcase.input,
                expected_output : testcase.output,
            }));
             const submitResult = await submitBatch(submissions)
             const tokenResult = submitResult.map((value)=> value.token);
             const testResult = await submitToken(tokenResult);
             
    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = true;
    let errorMessage = null;

    for(const test of testResult){
        if(test.status_id==3){
           testCasesPassed++;
           runtime = runtime+parseFloat(test.time)
           memory = Math.max(memory,test.memory);
        }else{
          if(test.status_id==4){
            status = false
            errorMessage = test.stderr
          }
          else{
            status = false
            errorMessage = test.stderr
          }
        }
    }

   
  
   res.status(201).json({
    success:status,
    testCases: testResult,
    runtime,
    memory
   });
             

    }
    catch(err){
        res.status(500).send("Erro"+err.message);
    }
}


module.exports = {submitCode,runcode}