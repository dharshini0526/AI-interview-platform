import {useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import img from "../assets/Blackbox.webp"

function Login(){

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();

    const handleSubmit=async (e)=>{
        e.preventDefault();

        try{
            const response=await api.post("/auth/login",{
                email,
                password,
            });
            localStorage.setItem("token",response.data.token);
            localStorage.setItem("fullName", response.data.user.fullName);
            toast.success("Login successful");
            navigate("/dashboard");
        }
        catch(error){
            toast.error(error.response?.data?.message || "Login Failed");
        }
        console.log({
        email,
        password
    })
    }
    
    return(
        <div className="container-fluid vh-100">
            <div className="row h-100">
                <div className="col-md-7">
                    <img
                        src={img}
                        alt="AI Interview"
                        className="w-100 h-100"
                        style={{
                            objectFit: "cover",
                            minHeight: "100vh"
                        }}
                    />
            
                </div>
                <div className="col-md-5 d-flex justify-content-center align-items-center">
                    <div className="w-75">
                    <h1 className="text-center mb-3"><strong>SIGN IN </strong></h1>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-control" value={email} name="email" onChange={(e)=>setEmail(e.target.value)}/>
                        </div>
                        <div className="mb-2">
                            <label className="form-label">Password</label>
                            <input type="password" className="form-control" name="password" value={password}
                            onChange={(e)=>setPassword(e.target.value)}/>
                        </div>
                        <div className="text-end mb-3">
                            <small className="text-primary" style={{cursor:"pointer"}}>Forget Password?</small>
                        </div>
                        <button type="submit" className="btn btn-dark w-100 mb-3">LOGIN</button>
                        <div className="text-center mb-3">
                            <span>OR</span>
                        </div>
                        <Link to="/register" className="btn btn-outline-dark w-100">
                                REGISTER
                            </Link>
                    </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login;