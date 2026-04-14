const mongoose = require('mongoose');
const {Schema} = mongoose;
const problemSchema = new Schema({
    title:{
        type: String,
        requird : true,
    },
    description:{
        type: String,
        required : true,
    },
    difficulty:{
        type: String,
        emum : ['easy','medium','hard'],
        required : true,
    },
    tags:{
        type : String,
        enum : ["Array","Linkedlist","String","Graph"],
    },
    visibleTestCases:[
        {
            input:{
                type:String,
                required:true,
            },
            output:{
                type:String,
                required:true,
            },
            explanation:{
                type:String,
                required:true,
            }
        }
    ],

     hiddenTestCases:[
        {
            input:{
                type:String,
                required:true,
            },
            output:{
                type:String,
                required:true,
            }
            
        }
    ],

    startCode : [
        {
            language:{
                type:String,
                enum : ['c++','javascript','python','java'],
                required : true,
            },
            initialCode:{
                type:String,
                requird:true,
            }
        }
    ],

    referenceSolution : [
        {
            language:{
                type:String,
                enum : ['c++','javascript','python','java'],
                required : true,
            },
            completeCode:{
                type:String,
                requird:true,
            }
        }
    ],

    problemCreator : {
        type : Schema.Types.ObjectId,
        ref : "user",
        requird : true,
    }
})
const Problem = mongoose.model('problem',problemSchema);
module.exports = Problem;