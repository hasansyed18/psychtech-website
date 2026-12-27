
import { BrowserRouter, Routes, Route } from "react-router";

import Home from "./pages/Home/Home";
import Navbar from "./components/layout/Navbar";

function About() {
  return <h1>About PsycTech</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* About page */}
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
