import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";
import imgg from "../assets/Blackbox.webp";

function Register() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/auth/register", {
                fullName,
                email,
                password,
            });
            toast.success(response.data.message || "Registration Successful");

            navigate("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div className="container-fluid vh-100">
            <div className="row h-100">

                <div className="col-md-7 ">
                    <img
                    src={imgg}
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

                        <h1 className="text-center mb-4">
                            <strong>REGISTER</strong>
                        </h1>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-dark w-100 mb-3"
                            >
                                REGISTER
                            </button>

                            <div className="text-center">
                            Already have an account?{" "}
                                <Link to="/login" className="text-decoration-none">
                                    Login
                                </Link>
                            </div>

                        </form>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Register;