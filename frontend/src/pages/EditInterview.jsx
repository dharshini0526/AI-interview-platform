import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import Navbar from "../components/Navbar";

function EditInterview() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [difficulty, setDifficulty] = useState("Easy");
    const [numberOfQuestions, setNumberOfQuestions] = useState(5);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchInterview();
    }, []);

    const fetchInterview = async () => {
        try {
            const response = await api.get("/interview");

            const interview = response.data.find(
                (item) => item._id === id
            );

            if (!interview) {
                toast.error("Interview not found");
                navigate("/dashboard");
                return;
            }

            setTitle(interview.title);
            setCompany(interview.company);
            setRole(interview.role);
            setDifficulty(interview.difficulty);
            setNumberOfQuestions(interview.numberOfQuestions);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                    "Failed to fetch interview"
            );
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            await api.put(`/interview/${id}`, {
                title,
                company,
                role,
                difficulty,
                numberOfQuestions,
            });

            toast.success("Interview Updated Successfully");

            navigate("/dashboard");

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                    "Failed to update interview"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        Edit Interview
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">
                                Title
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={title}
                                onChange={(e) =>
                                    setTitle(e.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Company
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={company}
                                onChange={(e) =>
                                    setCompany(e.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Role
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                value={role}
                                onChange={(e) =>
                                    setRole(e.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Difficulty
                            </label>

                            <select
                                className="form-select"
                                value={difficulty}
                                onChange={(e) =>
                                    setDifficulty(e.target.value)
                                }
                            >
                                <option>Easy</option>
                                <option>Medium</option>
                                <option>Hard</option>
                            </select>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">
                                Number of Questions
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                value={numberOfQuestions}
                                onChange={(e) =>
                                    setNumberOfQuestions(
                                        Number(e.target.value)
                                    )
                                }
                                min="1"
                                max="20"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-dark w-100"
                            disabled={loading}
                        >
                            {loading
                                ? "Updating..."
                                : "Update Interview"}
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
}

export default EditInterview;