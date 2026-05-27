import React from "react";
import "./data.scss";
import { motion } from "framer-motion";
const Data = () => {
  return (
    <div className="data-main">
      <div className="data-container ">
        <div className="data-left   ">
          <div className="data-content-holder  ">

            <motion.div
              className=""
              initial={{ x: +500, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <img
                className="data-image"
                src="/images/srattha01.jpg"
                alt="Description of the image"
                width={467}
                height={700}
              />
            </motion.div>

          </div>
        </div>
        <div className="data-right ">
          <h className="data-heading">Designer Curtains</h>

          <p className="data-content">Home Interiors</p>
          <motion.div
            className=""
            initial={{ x: -500, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img
              className="data-image"
              src="/images/srattha02.jpg"
              alt="Description of the image"
              width={467}
              height={700}

            />
          </motion.div>
        </div>
      </div>
    </div>

  );
};

export default Data;
