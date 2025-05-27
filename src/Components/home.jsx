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
const Home = () => {
  return (
    <div className="main_outter ">
      <div className="main">
        <div className="home_sec01 ">
          <div className="home-sec bg-gray-800">
          
            <div className="home-left   ">
            
              <div className="content-holder  ">
              <motion.h1
              src="/images/home1.png"
              alt="Description of the image"
              width={1440}
              height={640}
              className=""
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <h1 className="home-heading text-amber-50 animate-zoomIn">
                  A Technology Enabled Vertical Contractor
                </h1>
                </motion.h1> 

                <motion.img
              src="/images/home1.png"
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
              

            <div className="home-description">
            <p className="home-content  text-amber-50">
                  Lörem ipsum preng förlåtturné satelingar. Pretyp spevis och
                  åssa. Dumpling ynårat. Multisat livslogga digisk ves: tring.
                  Valstuga hemivövis gan semivis fartad. Lörem ipsum preng
                  förlåtturné satelingar. Pretyp spevis och åssa. Dumpling
                  ynårat. Multisat livslogga digisk ves: tring. Valstuga
                  hemivövis gan semivis fartad.
                </p>
            </div>
           
            
            
            
          </div>
          
        </div>

       

        <Projects />
        {/* <Plan /> */}
        {/* <Work /> */}
        <Data />
        {/* <Sponsors /> */}
        <Favorite />
        {/* <Clients /> */}
      </div>
    </div>
  );
};

export default Home;
