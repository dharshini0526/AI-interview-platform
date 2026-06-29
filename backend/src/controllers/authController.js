const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");


const registerUser=async(req,res)=>{
    try{
        const{fullName,email,password}=req.body;
        if(!fullName || !email || !password){
            return res.status(400).josn({
                message:"All fields are required"
            });
        }
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"Email already exists"
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user= await User.create({
            fullName,
            email,
            password:hashedPassword
        });
        res.status(201).json({
            message:"User registered successfully",
            user:{
                id:user._id,
                fullName:user.fullName,
                email:user.email
            }
        })
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};


const loginUser=async(req,res)=>{
    const {email,password}=req.body;
    const user =await User.findOne({email});

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        });
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({
            message:"Invalid email or password"
        });
    }
    const token=jwt.sign(
        {
            id:user._id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"24h",
        },
    );
    res.status(200).json({
        message:"Login sucessful",
        token,
        user:{
            id:user._id,
            fullName:user.fullName,
            email:user.email,
        },
    });
};

const getProfile=async(req,res)=>{
    return res.status(200).json(req.user);
}
module.exports={registerUser,
    loginUser,
    getProfile
};