import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Inline from "./pages/inline/Inline";
import External from "./pages/external.tsx/External";
import Header from "./comonents/header/Header";

function App() {
  return (
    <div className="min-h-screen bg-slate-700 text-slate-300">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/inline" element={<Inline />} />
        <Route path="/external" element={<External />} />
      </Routes>
    </div>
  );
}

export default App;
