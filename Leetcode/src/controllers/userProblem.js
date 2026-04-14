const {getLanguageById,submitBatch,submitToken} = require('../utils/problemUtility');
const submission = require('../models/submission')
const problem = require('../models/problem')
const User = require('../models/user');
const SolutionVideo = require('../models/solutionVideo');
const createProblem = async(req,res)=>{

    const {title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution,problemCreator} = req.body;

    try{

        for(const {language,completeCode} of referenceSolution){
            
            const languageID = getLanguageById(language);
            const submissions = visibleTestCases.map((testcase)=>({
                 source_code : completeCode,
                language_id : languageID,
                stdin : testcase.input,
                expected_output : testcase.output,
            }))

            const submitResult = await submitBatch(submissions)
            // console.log(submitResult);
            const tokenResult = submitResult.map((value)=> value.token);
            const testResult = await submitToken(tokenResult);
            // console.log(testResult);
            for(const test of testResult){
                if(test.status_id != 3){
                  return res.status(400).send("Error Occured");
                }
            }
        }
        const userproblem = await problem.create({
            ...req.body,
            problemCreator:req.result._id,
        });
        res.status(201).send('Problem saved successfully');
    }
    catch(err){
        res.send("Error",err.message);
    }
}


const updateProblem= async(req,res)=>{
    const {id} = req.params;
    const {title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution,problemCreator} = req.body;

    try{
        if(!id){
           return res.status(400).send("Invalid ID Feild");
        }
        const DSAProblem = await problem.findById(id);
        if(!DSAProblem){
          return res.status(404).send("ID is not present in DB");
        }
        for(const {language, completeCode} of  referenceSolution){
            const languageID = getLanguageById(language);
            const submissions = visibleTestCases.map((testcase)=>({
                source_code : completeCode,
                language_id : languageID,
                stdin : testcase.input,
                expected_output : testcase.output,
            }))
             const submitResult = await submitBatch(submissions);
             const tokenResult = submitResult.map((value)=>(value.token));
             const testResult = await submitToken(tokenResult);
              for(const test of testResult){
                if(test.status_id != 3){
                  return res.status(400).send("Error Occured");
                }
            }
        }
      const newProblem =  await problem.findByIdAndUpdate(id,{...req.body},{runValidators:true, new:true});
      res.status(200).send(newProblem)

    }
    catch(err){
        res.status(400).send("Error"+err);
    }
}

const delteProblem = async(req,res)=>{
    const {id} = req.params;
    
    try{
if(!id){
    return res.status(400).send("Invalid ID Feild");
}
const DSAProblem = await problem.findByIdAndDelete(id);
if(!DSAProblem){
      return res.status(404).send("ID is not present in DB");
}
res.status(200).send("Problem Deleted Successfully");

    }
    catch(err){
        res.send(404).send("Error"+err);
    }
}

const getProblembyId = async(req,res)=>{
    const {id} = req.params;
    try{
        if(!id){
            return res.status(400).send("Invalid ID Feild");
        }
        const DSAProblem = await problem.findById(id).select(' _id title description difficulty tags visibleTestCases startCode referenceSolution');
        if(!DSAProblem){
            return res.status(404).send("Question is not present in DB");
        }
        const videos = await SolutionVideo.findOne({ problemId : id });
//         console.log(videos);
//         if(videos){  
//             console.log('run');  
//    const {secureUrl,cloudinaryPublicId,thumbnailUrl,duration} = videos;
//    DSAProblem.secureUrl = secureUrl;
//    DSAProblem.cloudinaryPublicId = cloudinaryPublicId;
//    DSAProblem.thumbnailUrl = thumbnailUrl;
//    DSAProblem.duration = duration;
   
// console.log(DSAProblem);
//    return res.status(200).send(DSAProblem);
//    }
   
    
//         res.send(DSAProblem);
const problemData = DSAProblem.toObject();

if (videos) {
  const { secureUrl, cloudinaryPublicId, thumbnailUrl, duration } = videos;
  problemData.secureUrl = secureUrl;
  problemData.cloudinaryPublicId = cloudinaryPublicId;
  problemData.thumbnailUrl = thumbnailUrl;
  problemData.duration = duration;

  return res.status(200).json(problemData);
}

res.status(200).json(problemData);

    }
    catch(err){
        res.status(500).send("Error"+err);
    }
}

const getAllProbelm = async(req,res)=>{
    try{
        const AllProblems = await problem.find({}).select('_id title tags difficulty');
        if(AllProblems.length == 0){
            return res.status
        }
        res.send(AllProblems);
    }
    catch(err){
         res.status.send("Error"+err);
    }
}
const solvedAllProblembyUser = async(req,res)=>{
    try{
       const userId = req.result._id;
       const user = await User.findById(userId).populate({
   
        path : "problemSolved",
        select : "_id  title  difficulty tags"
       });
       res.status(200).send(user.problemSolved)

    }
    catch(err){
        res.status(500).send("Error",err.message);
    }
    
}
const submittedProblem = async(req,res)=>{
    try{
        const userId = req.result._id;
        const problemId = req.params.pid;
     const ans =  await submission.find({userId,problemId});
     if(ans.length == 0){
        res.status(200).send("no sumbmission");
        return ;
     }
     res.status(200).send(ans);
        
    }
    catch(err){
        res.status(500).send("Error",err.message);
    }
}





module.exports = {createProblem,updateProblem,delteProblem,getProblembyId,getAllProbelm,solvedAllProblembyUser,submittedProblem};