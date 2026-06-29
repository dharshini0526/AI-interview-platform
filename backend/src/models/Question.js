const mongoose=require("mongoose");
const questionSchema=new mongoose.Schema(
    {
        interview:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"Interview",
            require:true
        },
        question:{
            type:String,
            require:true
        },
        answer:{
            type:String,
            default:""
        },
        feedback:{
            type:String,
            default:""
        },
        score:{
            type:Number,
            default:0
        },


    },
    {
        timestamps:true
    }
);
module.exports=mongoose.model("Question",questionSchema);