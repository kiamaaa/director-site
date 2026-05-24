import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar"; 
import AddDirector from "../pages/AddDirector";
import DirectorDetail from "../pages/DirectorDetail";
import Directors from "../pages/Directors";
import Home from "../pages/Home";
import UpdateDirector from "../pages/UpdateDirector";
import NotFound from "../pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/directors" element={<Directors />} />
          <Route path="/director/:id" element={<DirectorDetail />} />
          <Route path="/adddirector" element={<AddDirector />} />
          <Route path="/updatedirector/:id" element={<UpdateDirector />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;