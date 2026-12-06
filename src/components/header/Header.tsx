import { Link } from "react-router-dom";
import "./header.css";
import rasm from "../../assets/logo (2).png";
import { CiSearch } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import hero from "../../assets/cofe.png";

function Header() {
  return (
    <div>
      <header style={{ backgroundImage: `url(${hero})` }}>
        <div className="header">

        <Link to="/">
          <div>
            <img src={rasm} alt="Logo" />
          </div>
        </Link>

        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/menu">Menu</Link>
            </li>
            <li>
              <Link to="/review">Review</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        <div>
          <CiSearch />
          <FaCartShopping />
        </div>


        </div>

        

        <div className="header-div">
          <h1>Keep your dreams 
             aroused with a cup 
             of coffee.</h1>

             <p>The coffee ideas shared by these generators are not 
              cool at all, as they are not a human being.</p>

              <button>Buy Now</button>
        </div>

      </header>
    </div>
  );
}

export default Header;
