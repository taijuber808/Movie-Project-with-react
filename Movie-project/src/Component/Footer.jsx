import React from "react";

function Footer() {
  return (
    <footer
      className="text-light py-5 mt-5"
      style={{ backgroundColor: "#141414" }}
    >
      <div className="container">
        <div className="row">

          {/* Logo */}
          <div className="col-lg-4 mb-4">
            <h3 className="text-danger fw-bold">
              🎬 MovieHub
            </h3>

            <p className="text-secondary">
              Discover the latest movies, trending shows,
              ratings and reviews all in one place.
            </p>

            <div className="d-flex gap-3 fs-4">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-twitter"></i>
              <i className="bi bi-youtube"></i>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-4 mb-4">
            <h5 className="text-white">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">Home</li>
              <li className="mb-2">Movies</li>
              <li className="mb-2">TV Shows</li>
              <li className="mb-2">Popular</li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-3 col-md-4 mb-4">
            <h5 className="text-white">Categories</h5>

            <ul className="list-unstyled">
              <li className="mb-2">Action</li>
              <li className="mb-2">Comedy</li>
              <li className="mb-2">Horror</li>
              <li className="mb-2">Sci-Fi</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-4 mb-4">
            <h5 className="text-white">Contact</h5>

            <p>
              <i className="bi bi-envelope-fill me-2"></i>
              support@moviehub.com
            </p>

            <p>
              <i className="bi bi-telephone-fill me-2"></i>
              +91 98765 43210
            </p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center text-secondary">
          © 2026 MovieHub. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;