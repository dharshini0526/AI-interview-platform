const mongoose=require("mongoose");

const interviewSchema=new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },
        title:{
            type:String,
            required:true,
        },
        company:{
            type:String,
            required:true,
        },
        role:{
            type:String,
            required:true,
        },
        difficulty:{
            type:String,
            enum:["Easy","Medium","Hard"],
            default:"Medium",
        },
        numberOfQuestions:{
            type:Number,
            default:10,

        },

    },
    {
        timestamps:true,
    }
);
module.exports=mongoose.model("Interview",interviewSchema);