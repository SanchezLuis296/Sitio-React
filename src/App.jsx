import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Biografia from "./components/Biografia";
import Novelas from "./components/Novelas";
import Adaptaciones from "./components/Adaptaciones";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-fill container py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/biografia" element={<Biografia />} />
            <Route path="/novelas" element={<Novelas />} />
            <Route path="/adaptaciones" element={<Adaptaciones />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
