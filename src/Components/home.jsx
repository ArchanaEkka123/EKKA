import React from "react";

import "./home.scss";
import About from "./about";
import Navbar from "./navbar";
import Projects from "./projects";
import ContactForm from "./contacform";
import Plan from "./plan";
import Work from "./work";
import Data from "./data";
import Sponsors from "./sponsors";
import Favorite from "./favorite";
import Clients from "./clients";
import { motion } from "framer-motion";
import Services from "./Services";
const Home = () => {
  return (
    <div className="main_outter ">
      <div className="main">
        <div className="home_sec01 ">
          <div className="home-sec bg-white-800">
            <div className="home-left   ">
              <div className="content-holder  ">
                <motion.h1
                  src="/images/curtain1.jpg"
                  alt="Description of the image"
                  width={1440}
                  height={640}
                  className=""
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <h1 className="home-heading text-amber-50 animate-zoomIn">
                    Transform Your Space with Premium Curtains & Window Solutions
                  </h1>
                  
                </motion.h1>
              
                <motion.img
                 src="/images/curtain1.jpg"
                  alt="Description of the image"
                  width={1440}
                  height={640}
                  className="homeimage"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                
              </div>
            </div>
             <h2 className="home-heading text-black-100 animate-zoomIn">
                    Elegant Designs • Quality Fabrics • Professional Installation
                  </h2>
            <div className="home-description">
              <p className="home-content  text-black-100">
                Custom-made curtains, blinds, and window furnishings designed to bring style, comfort, and functionality to every home and commercial space.
              </p>
            </div>
          </div>
        </div>

        <Projects />
                <Data />
                <Favorite />
                 <About />
                  <Services />
        {/* <Sponsers /> */}
       {/* <Work /> */}
        {/* <Clients /> */}
        
      </div>
    </div>
  );
};

export default Home;
