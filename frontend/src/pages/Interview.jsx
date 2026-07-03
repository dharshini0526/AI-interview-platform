import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import toast from "react-hot-toast";

function Interview() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    const [result, setResult] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    const [completed, setCompleted] = useState(false);
    const [results, setResults] = useState([]);

    useEffect(() => {
        fetchQuestions();
    }, []);

    const fetchQuestions = async () => {
        try {
            const response = await api.get(`/question/interview/${id}`);
            setQuestions(response.data);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch questions");
        }
    };

    const handleSubmit = async () => {
        if (!answer.trim()) {
            toast.error("Please enter your answer");
            return;
        }

        try {
            setLoading(true);

            const currentQuestion = questions[currentIndex];

            const response = await api.post(
                `/question/${currentQuestion._id}/answer`,
                {
                    answer,
                }
            );

            const score = response.data.question.score;
            const feedback = response.data.question.feedback;

            setResult({
                score,
                feedback,
            });

            setResults((prev) => [
                ...prev,
                {
                    question: currentQuestion.question,
                    score,
                    feedback,
                },
            ]);

            setSubmitted(true);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to evaluate answer");
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (currentIndex === questions.length - 1) {
            setCompleted(true);
            return;
        }

        setCurrentIndex((prev) => prev + 1);
        setAnswer("");
        setResult(null);
        setSubmitted(false);
    };

    if (questions.length === 0) {
        return (
            <div className="container mt-5 text-center">
                <h3>Loading Questions...</h3>
            </div>
        );
    }

    if (completed) {
        const averageScore =
            results.reduce((sum, item) => sum + Number(item.score), 0) /
            results.length;

        return (
            <div className="container mt-5">
                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                         Interview Completed
                    </h2>

                    <h4 className="text-center">
                        Average Score: {averageScore.toFixed(1)} / 10
                    </h4>

                    <hr />

                    {results.map((item, index) => (
                        <div key={index} className="mb-4">

                            <h5>Question {index + 1}</h5>

                            <p>
                                <strong>Question:</strong>
                                <br />
                                {item.question}
                            </p>

                            <p>
                                <strong>Score:</strong> {item.score}/10
                            </p>

                            <p>
                                <strong>Feedback:</strong>
                                <br />
                                {item.feedback}
                            </p>

                            <hr />
                        </div>
                    ))}

                    <button
                        className="btn btn-dark"
                        onClick={() => navigate("/dashboard")}
                    >
                        Back to Dashboard
                    </button>

                </div>
            </div>
        );
    }

    const currentQuestion = questions[currentIndex];

    return (
        <div className="container mt-5">

            <div className="card shadow p-4">

                <h3 className="mb-4">
                    Question {currentIndex + 1} of {questions.length}
                </h3>

                <h5>{currentQuestion.question}</h5>

                <textarea
                    className="form-control mt-4"
                    rows="6"
                    value={answer}
                    disabled={submitted}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                />

                {!submitted ? (
                    <button
                        className="btn btn-dark mt-3"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? "Evaluating..." : "Submit Answer"}
                    </button>
                ) : (
                    <>
                        <div className="alert alert-success mt-4">

                            <h5>
                                Score: {result.score}/10
                            </h5>

                            <p className="mb-0">
                                <strong>Feedback:</strong>
                                <br />
                                {result.feedback}
                            </p>

                        </div>

                        <button
                            className="btn btn-primary mt-3"
                            onClick={handleNext}
                        >
                            {currentIndex === questions.length - 1
                                ? "Finish Interview"
                                : "Next Question"}
                        </button>
                    </>
                )}

            </div>

        </div>
    );
}

export default Interview;