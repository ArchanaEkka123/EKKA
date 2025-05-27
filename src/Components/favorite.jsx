import React from "react";
import "./favorite.scss";
import { motion } from "framer-motion";
const Favorite = () => {
  return (
    <div className="data-main">
      <div className="data-sec ">
        <motion.div
          className=""
          initial={{ x: -500, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="data-left   ">
            <div className="fav-content-holder  ">
              <h1 className="fav-heading text-white  text-7xl">Heading</h1>
              <p className="data-content text-white ">
                Lörem ipsum suprajyl kropredat seskapet prer. Doskade håvis sol,
                nöse
              </p>
              <p className="data-content text-white ">Learn More</p>
                                  
              </div>
          </div>
          
        </motion.div>
        <motion.div
          className=""
          initial={{ y: +200, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
        <div className="data-right  ">
  <div className="contact-us  text-white  bg-green-500">
  Contact Us 
  </div>
  <div className="contact-us  bg-gray-800 text-white  ">
  Download Capabilities 
  </div>
</div>
</motion.div>
      </div>
    </div>
  );
};

export default Favorite;
