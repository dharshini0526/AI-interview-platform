import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import CreateInterview from "./CreateInterview";
function Dashboard(){
    const [interviews,setInterviews]=useState([]);
    const navigate=useNavigate();

    useEffect(()=>{
        fetchInterviews();
    },[]);

    const fetchInterviews=async()=>{
        try{
            const response=await api.get("/interview");
            setInterviews(response.data);
        }
        catch(error){
            alert(error.response?.data?.message || "Failed to fetch interviews");
        }
    };
    const handleLogout=()=>{
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>My interviews</h2>
                <div>
                    <button className="btn btn-primary me-2" onClick={()=>navigate("/createInterview")}>
                        Create Interview
                    </button>
                    <button className="btn btn-danger" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>
                <div className="row">
                    {interviews.length===0 ?(
                        <h4>No Interviews Found</h4>
                    ):(
                        interviews.map((interview)=>(
                            <div className="col-md-4 mb-4"
                            key={interview._id}>
                                <div className="card shadow">
                                    <div className="card-body">
                                        <h5>{interview.title}</h5>
                                        <p><strong>Company: </strong>{interview.company}</p>
                                        <p><strong>Role: </strong>{interview.role}</p>
                                        <p><strong>Difficulty: </strong>{interview.difficulty}</p>
                                        <button className="btn btn-dark w-100" onClick={()=>
                                            navigate(`/interview/${interview._id}`)
                                        }>
                                            Open Interview
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                
            </div>
        </div>
    );

}
export default Dashboard;