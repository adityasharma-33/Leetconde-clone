const express = require('express');
const userMiddleware = require('../middleware/userMiddleware');
const submitRoute = express.Router();
const {submitCode,runcode} = require('../controllers/userSubmission')
submitRoute.post("/submit/:id",userMiddleware,submitCode);
submitRoute.post("/run/:id",userMiddleware,runcode)
module.exports = submitRoute;