const express=require("express");
const router=express.Router();

const protect=require("../middleware/authMiddleware");

const {
    addQuestion,
    evaluateAnswers
}=require("../controllers/questionController");

router.post("/:id",protect,addQuestion)
router.post("/:id/answer",protect,evaluateAnswers);
module.exports=router;