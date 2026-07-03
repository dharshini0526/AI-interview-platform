import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import toast, { Toaster } from "react-hot-toast";

function CreateInterview() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [difficulty, setDifficulty] = useState("Easy");
    const [numberOfQuestions, setNumberOfQuestions] = useState(5);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/interview", {
                title,
                company,
                role,
                difficulty,
                numberOfQuestions,
            });

            toast.success("Interview Created Successfully");

            navigate("/dashboard");

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create interview");
        }
    };

    return (
        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="text-center mb-4">
                    Create Interview
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Title</label>

                        <input
                            className="form-control"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Company</label>

                        <input
                            className="form-control"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Role</label>

                        <input
                            className="form-control"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Difficulty</label>

                        <select
                            className="form-select"
                            value={difficulty}
                            onChange={(e) => setDifficulty(e.target.value)}
                        >
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Number of Questions
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            value={numberOfQuestions}
                            onChange={(e) =>
                                setNumberOfQuestions(Number(e.target.value))
                            }
                            min="1"
                            max="20"
                        />
                    </div>

                    <button
                        className="btn btn-dark w-100"
                        type="submit"
                    >
                        Create Interview
                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreateInterview;