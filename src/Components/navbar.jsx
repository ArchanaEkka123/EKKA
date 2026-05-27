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
    <nav className="navbar justify-evenly  ">
      <div className="nav-heading-logo">
        <img
          className="logo"
          src="/images/whitepace-Logo.svg"
          alt="Description of the image"
          width={37}
          height={29}
        />
        <p className="nav_heading  text-amber-50">EKKA</p>
      </div>

      <ul className="nav_ul ">
        <li className="hover:animate-bounce text-black-900 text-4xl font-semibold">
          <Link to="/" className="nav_content text-amber-50 ">
            {" "}
            Home
          </Link>
        </li>
        <li className="hover:animate-bounce text-4xl font-semibold">
          <Link to="/work " className="nav_content text-amber-50 ">
            Our Products
          </Link>
        </li>
        <li className="hover:animate-bounce text-black-900 text-4xl font-semibold">
          <Link to="/About" className="nav_content  text-amber-50">
            About Us
          </Link>
        </li>

        
        <li className="hover:animate-bounce text-black-900 text-4xl font-semibold">
          <Link to="/plan" className="nav_content  text-amber-50">
            {" "}
            Pricing
          </Link>
        </li>
      </ul>

      <div className="nav-button-holder  ">
        <a href="./contactform" target="_blank">
          <button className="button-login text-black">Login</button>
        </a>
        <a href="./services" target="_blank">
          <button className="button ">
            Try EKKA 
            <img
              className="right-box-image  "
              src="/images/right-arrow.svg"
              alt="Description of the image"
              width={14}
              height={14}
            />
          </button>
        </a>
      </div>
    </nav>







    </motion.nav> 
  );
};

export default Navbar;
