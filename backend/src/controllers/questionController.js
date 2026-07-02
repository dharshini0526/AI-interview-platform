const Question=require("../models/Question");
const Interview=require("../models/Interview");
const {generateQuestions,evaluateAnswersWithAI
}=require("../services/geminiService");

const addQuestion=async (req,res)=>{
    try{
        const interviewId=req.params.id;
        const interview=await Interview.findById(interviewId);
        if(!interview){
            return res.status(404).json({
                message:"Interview not found"
            });
        }
        if (interview.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({
            message: "Not authorized"
        });
    }
        const {question}=req.body;
        const newQuestion=await Question.create({
        interview:interviewId,
        question
        });
        res.status(201).json({
            message:"Question added successfully",
            question:newQuestion
        })

    }
    catch(error){
        res.status(500).json({
            message:"Failed to add question",
            error:error.message
        });
    }
}

const evaluateAnswers=async(req,res)=>{
    try{
        const questionId=req.params.id;
        const question=await Question.findById(questionId);
        const interview = await Interview.findById(question.interview);


        if (interview.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({
            message: "Not authorized"
        });
}
        if(!question){
            return res.status(404).json({
                message:"Question not found"
            })
        }
        const {answer}=req.body;
        const result=await evaluateAnswersWithAI(
            question.question,
            answer
        );

        question.answer=answer;
        question.score=result.score;
        question.feedback=result.feedback;

        await question.save();
        res.status(200).json({
            message:"Answer evaluated successfully",
            question
        })

    }
    catch(error){
        res.status(500).json({
            message:"Failed to evaluate answers",
            error:error.message
        });
        
    }
};

const getQuestionsByInterview = async (req, res) => {
    try {
        const interviewId = req.params.id;

        const questions = await Question.find({
            interview: interviewId,
        });

        res.status(200).json(questions);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch questions",
            error: error.message,
        });
    }
};

module.exports={addQuestion,evaluateAnswers, getQuestionsByInterview};