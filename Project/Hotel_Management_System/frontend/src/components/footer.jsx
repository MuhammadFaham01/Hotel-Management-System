// Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <div className="footer">
        <div className="container">
          <div className="row">
            {/* Contact US */}
            <div className="col-md-4">
              <h3>Contact US</h3>
              <ul className="conta">
                <li>
                  <i className="fa fa-map-marker" aria-hidden="true"></i> Address
                </li>
                <li>
                  <i className="fa fa-mobile" aria-hidden="true"></i> +01 1234569540
                </li>
                <li>
                  <i className="fa fa-envelope" aria-hidden="true"></i>
                  <a href="#"> demo@gmail.com</a>
                </li>
              </ul>
            </div>

            {/* Menu Link */}
<div className="col-md-4">
  <h3>Menu Link</h3>
  <ul className="link_menu">
    <li className="active"><Link to="/">Home</Link></li>
    <li><Link to="/about">About</Link></li>
    <li><Link to="/room">Our Room</Link></li>
    <li><Link to="/gallery">Gallery</Link></li>
    <li><Link to="/blog">Blog</Link></li>
    <li><Link to="/contact">Contact Us</Link></li>
  </ul>
</div>

            {/* Newsletter */}
            <div className="col-md-4">
              <h3>News Letter</h3>
              <form className="bottom_form">
                <input
                  className="enter"
                  placeholder="Enter your email"
                  type="text"
                  name="Enter your email"
                />
                <button className="sub_btn" type="submit">Subscribe</button>
              </form>
              <ul className="social_icon">
                <li><a target="_" href="https://www.facebook.com/profile.php?id=61562110951297"><i className="fa fa-facebook" aria-hidden="true"></i></a></li>
                <li><a target="_" href="https://www.instagram.com/faham_siddiqui_01/?next=%2F&hl=en"><i className="fa fa-instagram" aria-hidden="true"></i></a></li>
                <li><a target="_" href="https://www.linkedin.com/in/muhammadfahamsiddiqui/"><i className="fa fa-linkedin" aria-hidden="true"></i></a></li>
                <li><a target="_" href="https://www.youtube.com/@MuhammadFaham-g1r"><i className="fa fa-youtube-play" aria-hidden="true"></i></a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
<div className="copyright">
  <div className="container">
    <div className="row">
      <div className="col-md-10 offset-md-1">
        <p>
          © {new Date().getFullYear()} All Rights Reserved. Design by{" "}
          <a href="https://fahamportfolio.netlify.app/">Muhammad Faham Siddiqui</a>
          <br /><br />
        </p>
      </div>
    </div>
  </div>
</div>

      </div>
    </footer>
  );
};

export default Footer;
