import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
    const [interviews, setInterviews] = useState([]);
    const navigate = useNavigate();
    const fullName = localStorage.getItem("fullName");

    useEffect(() => {
        fetchInterviews();
    }, []);

    const fetchInterviews = async () => {
        try {
            const response = await api.get("/interview");
            setInterviews(response.data);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                    "Failed to fetch interviews"
            );
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this interview?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/interview/${id}`);

            toast.success("Interview deleted successfully");

            fetchInterviews();
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                    "Failed to delete interview"
            );
        }
    };

    return (
        <>
            <Navbar />

            <div className="container py-5">

                {/* Header */}

                <div className="d-flex justify-content-between align-items-center mb-5">

                    <div>
                        <h2 className="fw-bold">
                            Welcom, {fullName}
                        </h2>

                        <p className="text-muted">
                            Manage all your AI interviews here.
                        </p>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/createInterview")}
                    >
                        + Create Interview
                    </button>

                </div>

                {/* Statistics */}

                <div className="row mb-5">

                    <div className="col-md-4 mb-3">

                        <div className="card shadow border-0">

                            <div className="card-body text-center">

                                <h5>Total Interviews</h5>

                                <h2 className="fw-bold">
                                    {interviews.length}
                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-3">

                        <div className="card shadow border-0">

                            <div className="card-body text-center">

                                <h5>Completed</h5>

                                <h2 className="fw-bold">
                                    --
                                </h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-3">

                        <div className="card shadow border-0">

                            <div className="card-body text-center">

                                <h5>Average Score</h5>

                                <h2 className="fw-bold">
                                    --
                                </h2>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Interviews */}

                <div className="row">

                    {interviews.length === 0 ? (

                        <div className="text-center mt-5">

                            <h3>No Interviews Found</h3>

                            <p className="text-muted">
                                Create your first AI interview.
                            </p>

                            <button
                                className="btn btn-dark"
                                onClick={() =>
                                    navigate("/createInterview")
                                }
                            >
                                Create Interview
                            </button>

                        </div>

                    ) : (

                        interviews.map((interview) => (

                            <div
                                className="col-lg-4 col-md-6 mb-4"
                                key={interview._id}
                            >

                                <div className="card shadow h-100 border-0">

                                    <div className="card-body">

                                        <h4 className="fw-bold">
                                            {interview.title}
                                        </h4>

                                        <hr />

                                        <p>
                                            <strong>Company:</strong>{" "}
                                            {interview.company}
                                        </p>

                                        <p>
                                            <strong>Role:</strong>{" "}
                                            {interview.role}
                                        </p>

                                        <p>
                                            <strong>Difficulty:</strong>{" "}
                                            {interview.difficulty}
                                        </p>

                                        <p>
                                            <strong>Questions:</strong>{" "}
                                            {interview.numberOfQuestions}
                                        </p>

                                    </div>

                                    <div className="card-footer bg-white border-0">

                                        <button
                                            className="btn btn-dark w-100 mb-2"
                                            onClick={() =>
                                                navigate(
                                                    `/interview/${interview._id}`
                                                )
                                            }
                                        >
                                            Open Interview
                                        </button>

                                        <button
                                            className="btn btn-outline-primary w-100 mb-2"
                                            onClick={() =>
                                                navigate(
                                                    `/edit-interview/${interview._id}`
                                                )
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-outline-danger w-100"
                                            onClick={() =>
                                                handleDelete(interview._id)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>
        </>
    );
}

export default Dashboard;