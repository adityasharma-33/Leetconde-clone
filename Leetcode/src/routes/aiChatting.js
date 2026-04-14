const express = require('express');
const Airoute = express.Router();
const userMiddleware = require('../middleware/userMiddleware');
const solveDoutes = require('../controllers/solveDoutes');
Airoute.post('/chat',userMiddleware,solveDoutes);

module.exports = Airoute;