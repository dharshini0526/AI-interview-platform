const Interview=require("../models/Interview");
const Question = require("../models/Question");
const {generateQuestions}=require("../services/geminiService");

const createInterview=async(req,res)=>{
    try{
        const{
            title,
            company,
            role,
            difficulty,
            numberOfQuestions
        }=req.body;
        const interview=await Interview.create({
            user:req.user._id,
            title,
            company,
            role,
            difficulty,
            numberOfQuestions
        });
        const questions= await generateQuestions(
            company,
            role,
            difficulty,
            numberOfQuestions
        );

        for(const question of questions){
            await Question.create({
                interview:interview._id,
                question
            })
        }

        res.status(201).json({
            message:"Interview created successfully",
            interview,
            questions
        });
    }
    catch(error){
        res.status(500).json({
            message:"Failed to create interview",
            error:error.message
        })
    }

};

const getMyInterview=async(req,res)=>{
    try{
        const interviews=await Interview.find({
        user:req.user._id
    })
    res.status(200).json(interviews);
    }
    catch(error){
        res.status(500).json({
            message:"Failed to fetch interviews",
            error:error.message
        });
    }
};

const deleteMyInterview=async(req,res)=>{
    try{
        const interviewId=req.params.id;
        const interview=await Interview.findById(interviewId);
        if(!interview){
            return res.status(404).json({
                message:"Interview not found"
            })
        }
        if(interview.user.toString()!=req.user._id.toString()){
            return res.status(401).json({
                message:"Not authorized"
            });
        }

        await Question.deleteMany({
            interview: interviewId
        });
        await interview.deleteOne();
        res.status(200).json({
            message:"Interview deleted successfullt"
        });


    }
    catch(error){
        res.status(500).json({
            message:"Failed to delete the message",
            error:error.message
        });
    }
};

const updateMyInterview=async(req,res)=>{
    try{
    const interviewId=req.params.id;
    const interview= await Interview.findById(interviewId);

    if(!interview){
        return res.status(404).json({
            message:"Interview not found"
        });
    }
    if(interview.user.toString() != req.user._id.toString()){
        return res.status(401).json({
            message:"Not authorized"
        });
    }
    const {
        title,
        company,
        role,
        difficulty,
        numberOfQuestions
    }=req.body;
    interview.title=title ?? interview.title;
    interview.company=company ?? interview.company;
    interview.role=role ?? interview.role;
    interview.difficulty=difficulty ?? interview.difficulty;
    interview.numberOfQuestions=numberOfQuestions ?? interview.numberOfQuestions;

    await interview.save();
    res.status(200).json({
        message:"Interview updated successfully",
        interview
    });
    }
    catch(error){
        res.status(500).json({
            message:"Failed to update interview",
            error:error.message
        })
    }

}

const getMyInterviewById=async(req,res)=>{
    const interviewId=req.params.id;
    const interview=await Interview.findById(interviewId);
    try{
    if(!interview){
        return res.status(400).json({
            message:"Interview not found"
        })
    }
    if(interview.user.toString()!==req.user._id.toString()){
        return res.status(401).json({
            message:"Not authorized"
        })
    }
    const questions=await Question.find({
        interview:interviewId
    })
    res.status(200).json({
    interview,
    questions
    });}
        catch(error){
        res.status(500).json({
            message:"Failed to get interview",
            error:error.message
        });
    }
}

module.exports ={createInterview,getMyInterview,deleteMyInterview,updateMyInterview,getMyInterviewById};