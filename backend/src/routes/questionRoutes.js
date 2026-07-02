const express=require("express");
const router=express.Router();

const protect=require("../middleware/authMiddleware");

const {
    addQuestion,
    evaluateAnswers,
    getQuestionsByInterview
}=require("../controllers/questionController");

router.get("/interview/:id", protect, getQuestionsByInterview);
router.post("/:id",protect,addQuestion)
router.post("/:id/answer",protect,evaluateAnswers);
module.exports=router;