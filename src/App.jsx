import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./components/About";

import Home from "./Pages/Home";
import Project from "./Pages/Project";
import Education from "./Pages/Education";
import Certificate from "./Pages/Certificate";
import Details from "./Pages/Details";

function App() {
  return (
    <div
      style={{
        background: "#050505",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/education" element={<Education />} />
        <Route path="/certificates" element={<Certificate />} />
        <Route path="/contact" element={<Details />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;