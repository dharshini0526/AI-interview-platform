import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateInterview from "./pages/CreateInterview";
import EditInterview from "./pages/EditInterview";
import Interview from "./pages/Interview";
import {Toaster} from "react-hot-toast";
import { Route,Routes,BrowserRouter } from "react-router-dom";
import Landing from "./pages/Landing";

function App(){
    return(
        <div>
            <BrowserRouter>
            <Toaster position="top-right" reverseOrder={false}/>
            <Routes>
                <Route path="/" element={<Landing/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path="/createinterview" element={<CreateInterview/>}/>
                <Route path="/interview/:id" element={<Interview/>}/>
                <Route path="/edit-interview/:id" element={<EditInterview />} />
            </Routes>
            </BrowserRouter>
        </div>
    )
}
export default App;