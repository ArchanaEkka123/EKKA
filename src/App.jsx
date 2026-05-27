import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./Components/home";
import About from "./Components/about";
import ContactForm from "./Components/contacform";
import Footer from "./Components/footer";
import Navbar from "./Components/navbar";
import Services from "./Components/Services";
import Projects from "./Components/projects";
import Plan from "./Components/plan";
import Sponsers from "./Components/sponsors" ;
import Work from "./Components/work" ;
const App = () => {
  return (
    <BrowserRouter>
    <div  className="nav-app">  <Navbar /></div>  
    {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contactform" element={<ContactForm />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/plan" element={<Plan />} />
         <Route path="/sponsers" element={<Sponsers />} />
  <Route path="/work" element={<Work />} />

      </Routes>
      <Footer/>
    </BrowserRouter>
  );
};

export default App;
