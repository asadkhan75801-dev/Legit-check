// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CompanyVerification from "./pages/CompanyVerification";
import HeaderAnalyzer from "./pages/HeaderAnalyzer";  // <-- Import the new page
import Timeline from "./pages/Timeline";              // ✅ Add this line

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#0A0F1E] text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company-verification" element={<CompanyVerification />} />
            <Route path="/header-analyzer" element={<HeaderAnalyzer />} /> {/* Add this */}
            <Route path="/timeline" element={<Timeline />} /> {/* ✅ Add this */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
