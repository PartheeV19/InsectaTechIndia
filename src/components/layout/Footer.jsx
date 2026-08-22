import React from 'react';
import { Link } from 'react-router-dom';
import classes from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={classes.footer}>
      <div className={`container ${classes.footerGrid}`}>
        <div className={classes.brandCol}>
          <Link to="/" className={classes.logo}>
            <img
              src="/assets/qt=q_95.webp"
              alt="InsectaTech Logo"
              className={classes.logoImg}
            />
          </Link>
          <p className={classes.mission}>
            Producing high-value BSFL protein ingredients and sustainable nutrition inputs through disciplined manufacturing and circular bioprocessing.
          </p>
        </div>

        <div className={classes.navCol}>
          <h3>Products</h3>
          <ul>
            <li><Link to="/products">Overview</Link></li>
            <li><Link to="/products">Live Larvae</Link></li>
            <li><Link to="/products">Dry Larvae</Link></li>
            <li><Link to="/products">Protein Meal</Link></li>
            <li><Link to="/products">Frass Fertilizer</Link></li>
            <li><Link to="/products">Chitin</Link></li>
          </ul>
        </div>

        <div className={classes.contactCol}>
          <h3>Contact</h3>
          <p>Email: info@insectatechindia.com</p>
          <p>Phone: +91 73966 00114</p>
          <div className={classes.cookieNotice}>
            <p className={classes.microCopy}>This website uses cookies.</p>
          </div>
        </div>
      </div>

      <div className={classes.bottomBar}>
        <div className="container">
          <p>© 2025 InsectaTech Private Limited. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
