const express = require('express');
const app = express();
const main = require('./config/db')
require('dotenv').config();
const cookieParser = require('cookie-parser')
const User = require('./models/user')
const authRouter = require('./routes/userAuth');
const problemRouter = require('./routes/problemCreator')
const redisClient = require('./config/redis')
const submitRoute = require("./routes/submit")
const Airoute = require('./routes/aiChatting');
const cors = require('cors');
const videoRouter = require('./routes/videoCreator');
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));


app.use(express.json()); // parses application/json
app.use(express.urlencoded({ extended: true })); // parses form data
app.use(cookieParser());
app.use("/user",authRouter);
app.use("/problem",problemRouter);
app.use("/submission",submitRoute);
app.use("/ai",Airoute);
app.use('/video',videoRouter);
const Initializeconnection = async()=>{
    try{
        // await Promise.all([main(),redisClient.connect()]);
        await Promise.all([main(), redisClient.connect()]);

        console.log("DB connected");
        app.listen(process.env.PORT,()=>{
            console.log("connect to server: "+ process.env.PORT);
        })
    }
    catch(err){
        console.log("Errot"+err);
    }
}
Initializeconnection();


