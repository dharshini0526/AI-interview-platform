require("dotenv").config();

const express=require("express");
const cors=require("cors");

const connectDB=require("./config/db");
const authRoutes=require("./routes/authRoutes");
const interviewRoutes=require("./routes/interviewRoutes");
const questionRoutes=require("./routes/questionRoutes");

const app=express();
app.use(express.json());
app.use(cors());
app.use("/api/auth",authRoutes);
app.use("/api/interviews",interviewRoutes);
app.use("/api/questions",questionRoutes);

connectDB();
const PORT=process.env.PORT||5000;

app.get("/",(req,res)=>{
    console.log("API is running")
});

app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
})