import React from "react";
import "./projects.scss";
import About from "./about";
import Navbar from "./navbar";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="projects">
     

      <div className="sec_holder bg-white">
      
      <div className="left">
          <p className="heading">Curtains</p>
          <p className="sub-heading">
          Designs
          </p>  
          
        </div>
   

    <motion.div
            className="card"
            initial={{ x: +1000, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
        <div className="right-box">
         
          <div className="underline bg-gray-500"></div>
          <img
            className="right-box-image  "
            src="/images/artbovich01.jpg"
            alt="Description of the image"
            width={400}
            height={279}
          />
          <p className="projects-content">
          Custom-made curtains, blinds, and window furnishings designed to bring style, comfort, and functionality to every home and commercial space.
          </p>
        </div>
        <div className="right-box">
       
          <div className="underline bg-gray-500"></div>
          <img
            className="right-box-image  "
            src="/images/artbovich02.jpg"
            alt="Description of the image"
            width={400}
            height={279}
          />
          <p className="projects-content">
          Custom-made curtains, blinds, and window furnishings designed to bring style, comfort, and functionality to every home and commercial space.
          </p>
        </div>
        <div className="right-box">
       
          <div className="underline bg-gray-500"></div>
          <img
            className="right-box-image 
             "
            src="/images/artbovich03.jpg"
            alt="Description of the image"
            width={400}
            height={279}
          />
          <p className="projects-content">
          Custom-made curtains, blinds, and window furnishings designed to bring style, comfort, and functionality to every home and commercial space.
          </p>
        </div>
        </motion.div>
      </div>

      

      
    </div>  
  );
};

export default Projects;
