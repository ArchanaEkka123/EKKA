import React from "react";
import "./work.scss";
import { motion } from "framer-motion";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";

// import "swiper/css";
const Work = () => {
  return (
    <div className="work-main">
      <div className="work-sec">
        <div className="work   ">
          <div className="content-holder  ">
            <h1 className=" font-semibold text-6xl text-amber-50">
              Our Products
            </h1>
            <p className=" text-lg text-amber-50">
              Enhance your interiors with our exclusive range of stylish and functional curtains.
            </p>
          </div>
        </div>
        <div className="projects-main">
          <div className="heading-box ">

          </div>

          <div className="sec_holder bg-white">

            <div className=" left-box ">
              <p className="heading-sub">Curtains</p>


            </div>


            <motion.div
              className="card-holder"
              initial={{ x: +1000, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="card">
                <div className="right-box" >
                  <p className="  font-bold projects-content  ">
                    Blackout Curtains
                  </p>
                  <div className="underline bg-gray-500"></div>
                  <img
                    className="right-box-image  "
                    src="/images/artbovich01.jpg"
                    alt="Description of the image"
                    width={400}
                    height={279}
                  />
                  <ul>
                    <li>
                      Blocks sunlight completely
                    </li>
                    <li>
                      Enhances privacy
                    </li>
                    <li>
                      Ideal for bedrooms and home theaters
                    </li>
                  </ul>

                </div>
                <div className="right-box">
                  <p className="  font-bold projects-content">
                    Sheer Curtains
                  </p>
                  <div className="underline bg-gray-500"></div>
                  <img
                    className="right-box-image  "
                    src="/images/artbovich02.jpg"
                    alt="Description of the image"
                    width={400}
                    height={279}
                  />
                  <ul>
                    <li>
                      Lightweight and transparent fabric
                    </li>
                    <li>
                      Allows natural light while maintaining elegance
                    </li>
                    <li>
                      Perfect for living rooms and balconies
                    </li>
                  </ul>
                </div>
                <div className="right-box">
                  <p className="  font-bold projects-content">
                    Eyelet Curtains
                  </p>
                  <div className="underline bg-gray-500"></div>
                  <img
                    className="right-box-image 
                   "
                    src="/images/artbovich03.jpg"
                    alt="Description of the image"
                    width={400}
                    height={279}
                  />
                  <ul>
                    <li>
                      Blocks sunlight completely
                    </li>
                    <li>
                      Easy to slide and maintain
                    </li>
                    <li>
                      Suitable for homes and offices
                    </li>
                  </ul>
                </div>
              </div>

              <div className="card"> 
                <div className="right-box">
                <p className=" font-bold projects-content">
                  Printed Curtains
                </p>
                <div className="underline bg-gray-500"></div>
                <img
                  className="right-box-image  "
                  src="/images/artbovich01.jpg"
                  alt="Description of the image"
                  width={400}
                  height={279}
                />
                <ul>
                  <li>
                    Floral Prints
                  </li>
                  <li>
                    Geometric Patterns
                  </li>
                 
                </ul>

              </div>
                <div className="right-box">
                  <p className="  font-bold projects-content">
                    Designer Curtains
                  </p>
                  <div className="underline bg-gray-500"></div>
                  <img
                    className="right-box-image  "
                    src="/images/artbovich02.jpg"
                    alt="Description of the image"
                    width={400}
                    height={279}
                  />
                  <ul>
                    <li>
                      Premium fabrics and custom designs
                    </li>
                    <li>
                      Luxury interior solutions
                    </li>

                  </ul>
                </div>
                <div className="right-box">
                  <p className="  font-bold projects-content">
                    Customized Curtains
                  </p>
                  <div className="underline bg-gray-500"></div>
                  <img
                    className="right-box-image 
                   "
                    src="/images/artbovich03.jpg"
                    alt="Description of the image"
                    width={400}
                    height={279}
                  />
                  <ul>
                    <li>
                      Customized according to window size
                    </li>
                    <li>
                      Various styles and fabrics
                    </li>

                  </ul>
                </div></div>

            </motion.div>
          </div>




        </div>
      </div>
    </div>

  );
};

export default Work;
{/* <motion.div
      initial={{ x: 1000, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
 <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1200: {
            slidesPerView: 3,
          },
        }}
      >



       {curtainData.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="right-box">
              <p className="projects-content">{item.title}</p>

              <div className="underline bg-gray-500"></div>

              <img
                className="right-box-image"
                src={item.image}
                alt={item.title}
              />

              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>









    </motion.div> */}
