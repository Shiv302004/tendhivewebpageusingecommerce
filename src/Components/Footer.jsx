import React from "react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-white bg-opacity-50 text-light mt-5 pt-4 pb-3">
     <div className="container">
        <div className="row">

          {/* About Section */}
          <div className="col-md-4 mb-3">
            
            {/* Logo with proper size */}
            <img
              src={logo}
              alt="logo"
              style={{
                width: "250px",   // 👈 control logo width here
                height: "auto",
                marginBottom: "10px",
                backgroundcolour:"white"
              }}
            />

            <p className="small text-dark">
              Your one-stop destination for quality products at the best prices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3 text-dark">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-dark text-decoration-none">
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a href="/cartlist" className="text-dark text-decoration-none">
                  Cart
                </a>
              </li>
              <li>
                <a href="/wishlist" className="text-dark text-decoration-none">
                  Wishlist
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-md-4 mb-3 text-dark">
            <h5 className="mb-3">Contact Us</h5>
            <p className="small mb-1">Email: support@tendhive.com</p>
            <p className="small">Phone: +91 9876543210</p>

            {/* Social Icons */}
            <div className="mt-2">
              <i className="bi bi-facebook fs-5 me-3"></i>
              <i className="bi bi-instagram fs-5 me-3"></i>
              <i className="bi bi-twitter fs-5"></i>
            </div>
          </div>

        </div>

        <hr className="border-dark" />

        {/* Bottom Copyright */}
        <div className="text-center text-dark">
          <p className="mb-0 small">
            © {new Date().getFullYear()} TendHive. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
