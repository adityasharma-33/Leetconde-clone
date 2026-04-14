const express = require('express');
const problemRouter= express.Router();
const adminMiddleware = require('../middleware/adminMiddleware')
const userMiddleware = require('../middleware/userMiddleware');
const {createProblem,updateProblem,delteProblem,getProblembyId,getAllProbelm,solvedAllProblembyUser,submittedProblem,ChatwithAI} = require('../controllers/userProblem')

// admin 

problemRouter.post('/create',adminMiddleware,createProblem);
problemRouter.put('/update/:id',adminMiddleware,updateProblem)
problemRouter.delete('/delete/:id',adminMiddleware,delteProblem)

// // user
problemRouter.get('/problemById/:id',userMiddleware,getProblembyId);
problemRouter.get('/getAllProblem',userMiddleware,getAllProbelm);
problemRouter.get('/ProblemSolvedByUser',userMiddleware,solvedAllProblembyUser);
problemRouter.get('/submittedProblem/:pid',userMiddleware,submittedProblem);


module.exports = problemRouter;