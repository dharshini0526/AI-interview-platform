import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateInterview from "./pages/CreateInterview";
import Interview from "./pages/Interview";
import { Route,Routes,BrowserRouter } from "react-router-dom";
function App(){
    return(
        <div>
            <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path="/createinterview" element={<CreateInterview/>}/>
                <Route path="/interview/:id" element={<Interview/>}/>
            </Routes>
            </BrowserRouter>
        </div>
    )
}
export default App;