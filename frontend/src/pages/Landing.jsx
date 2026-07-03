import { useNavigate } from "react-router-dom";

function Landing() {

    const navigate = useNavigate();

    return (

        <div className="container-fluid bg-dark text-white vh-100">

            <div className="row h-100 align-items-center">

                <div className="col-lg-6 px-5">

                    <h1 className="display-3 fw-bold">
                        AI Interview Platform
                    </h1>

                    <p className="lead mt-4">
                        Practice technical interviews with AI-generated
                        questions and receive instant feedback to improve
                        your interview skills.
                    </p>

                    <div className="mt-4">

                        <button
                            className="btn btn-primary btn-lg me-3"
                            onClick={() => navigate("/login")}
                        >
                            Get Started
                        </button>

                        <button
                            className="btn btn-outline-light btn-lg"
                            onClick={() => navigate("/register")}
                        >
                            Register
                        </button>

                    </div>

                </div>

                <div className="col-lg-6">

                    <div className="card bg-dark text-white shadow-lg p-4">

                        <h3 className="mb-4">
                            Why Choose Us?
                        </h3>

                        <ul className="list-group ">

                            <li className="list-group-item bg-black text-white">
                                🤖 AI Generated Interview Questions
                            </li>

                            <li className="list-group-item bg-black text-white">
                                📊 Instant AI Evaluation
                            </li>

                            <li className="list-group-item bg-black text-white">
                                📈 Track Interview Progress
                            </li>

                            <li className="list-group-item bg-black text-white">
                                💼 Company Specific Questions
                            </li>

                            <li className="list-group-item bg-black text-white">
                                🎯 Improve Your Technical Skills
                            </li>

                        </ul>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Landing;