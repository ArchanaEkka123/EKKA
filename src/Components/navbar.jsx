import { Link } from "react-router-dom";
import "./navbar.scss"; // Optional for styling
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
const Navbar = () => {
  return (
      <motion.nav
              className=""
              initial={{ y: -500, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            >
    {/* <nav className="navbar   "> */}

      <div className="nav-heading-logo">
        <img
          className="logo"
          src="/images/contractor-logo.svg"
          alt="Description of the image"
          width={99}
          height={64}
        />
       
      </div>

      {/* <ul className="nav_ul ">
        <li className="hover:animate-bounce text-4xl font-semibold">
          <Link to="/" className="nav_content text-amber-50 ">
            Products
          </Link>
        </li>
        <li className="hover:animate-bounce text-black-900 text-4xl font-semibold">
          <Link to="/about" className="nav_content  text-amber-50">
            Solutions
          </Link>
        </li>

        <li className="hover:animate-bounce text-black-900 text-4xl font-semibold">
          <Link to="/projects" className="nav_content text-amber-50 ">
            {" "}
            Resources
          </Link>
        </li>
        <li className="hover:animate-bounce text-black-900 text-4xl font-semibold">
          <Link to="/plan" className="nav_content  text-amber-50">
            {" "}
            Pricing
          </Link>
        </li>
      </ul> */}

      <div className="nav-button-holder  ">
        <a href="./contactform" target="_blank">
          <button className="button-login text-white">281-471-2593</button>
        </a>
        <a href="./services" target="_blank">
          <button className="button text-amber-50"> 
            
            <img
              className="right-box-image  "
              src="/images/menu.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
          </button>
        </a>
      </div>
    {/* </nav> */}
    </motion.nav> 
  );
};

export default Navbar;
