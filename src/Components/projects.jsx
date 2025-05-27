import React from "react";
import "./projects.scss";
import About from "./about";
import Navbar from "./navbar";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="projects-main">
      <div className="heading-box ">
        <div className="underline bg-blue-600"></div>
      </div>

      <div className="sec_holder bg-white">
      <motion.p
      initial={{ y: 0 }}
      animate={{ y: -100 }}
      transition={{ duration: 2, ease: 'easeOut' }}
      style={{ position: 'absolute' }}
    >
      <div className=" left-box ">
          <p className="heading-sub">Project Management</p>
          <p className="projects-content">
          Benefits
          </p>
          
        </div>
    </motion.p>

    <motion.div
            className="card-holder"
            initial={{ x: +1000, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
        <div className="right-box">
          <p className="projects-content">
          01
          </p>
          <div className="underline bg-gray-500"></div>
          <img
            className="right-box-image  "
            src="/images/Frame 1.png"
            alt="Description of the image"
            width={400}
            height={279}
          />
          <p className="projects-content">
          Candice is an American former professional basketball
           player. Wiggins played college basketball at Stanford
            University, where she graduated as the all-time 
            leading scorer in Stanford.
          </p>
        </div>
        <div className="right-box">
        <p className="projects-content">
          02
          </p>
          <div className="underline bg-gray-500"></div>
          <img
            className="right-box-image  "
            src="/images/Frame 2.png"
            alt="Description of the image"
            width={400}
            height={279}
          />
          <p className="projects-content">
          Candice is an American former professional basketball player. Wiggins played college basketball at Stanford University, where she graduated as the all-time leading scorer in Stanford.
          </p>
        </div>
        <div className="right-box">
        <p className="projects-content">
          03
          </p>
          <div className="underline bg-gray-500"></div>
          <img
            className="right-box-image 
             "
            src="/images/Frame 3.png"
            alt="Description of the image"
            width={400}
            height={279}
          />
          <p className="projects-content">
          Candice is an American former professional basketball player. Wiggins played college basketball at Stanford University, where she graduated as the all-time leading scorer in Stanford.
          </p>
        </div>
        </motion.div>
      </div>

      

      
    </div>
  );
};

export default Projects;
