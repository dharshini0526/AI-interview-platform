const express = require("express");
const router = express.Router();

const { createInterview,getMyInterview ,updateMyInterview,deleteMyInterview,getMyInterviewById} = require("../controllers/interviewController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, createInterview);
router.get("/",protect,getMyInterview);
router.delete("/:id",protect,deleteMyInterview);
router.put("/:id",protect,updateMyInterview);
router.get("/:id", protect, getMyInterviewById);

module.exports = router;