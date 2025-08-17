import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
import Home from "./Components/Home.jsx";
import Blog from "./Components/Blog.jsx";
import Portfolio from "./Components/Portfolio.jsx";
import Services from "./Components/Services.jsx";
import About from "./Components/About.jsx";
import Contact from "./Components/ContactUs.jsx";
import '@fortawesome/fontawesome-free/css/all.min.css';

import './App.css';

function App() {
  return (
  
     <BrowserRouter>
     <Header />
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>


   
   
     
  );
}

export default App;
