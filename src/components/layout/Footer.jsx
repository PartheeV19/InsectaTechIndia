import React from 'react';
import { Link } from 'react-router-dom';
import classes from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={classes.footer}>
      <div className={`container ${classes.footerGrid}`}>
        <div className={classes.brandCol}>
          <Link to="/" className={classes.logo}>
            Insecta<span>Tech</span>
          </Link>
          <p className={classes.mission}>
            Transforming organic waste into premium, eco-friendly insect-based proteins and setting the standard for environmental excellence.
          </p>
        </div>
        
        <div className={classes.navCol}>
          <h3>Products</h3>
          <ul>
            <li><Link to="/live-larvae">Live Larvae</Link></li>
            <li><Link to="/dry-larvae">Dry Larvae</Link></li>
            <li><Link to="/protein-meal">Protein Meal</Link></li>
            <li><Link to="/bsfl-oil">BSFL Oil</Link></li>
            <li><Link to="/frass-fertilizer">Frass Fertilizer</Link></li>
            <li><Link to="/chitin">Chitin</Link></li>
          </ul>
        </div>
        
        <div className={classes.contactCol}>
          <h3>Contact</h3>
          <p>Email: filler@godaddy.com</p>
          <p>Phone: +91 73966 00114</p>
          <div className={classes.cookieNotice}>
            <p className={classes.microCopy}>This website uses cookies.</p>
          </div>
        </div>
      </div>
      
      <div className={classes.bottomBar}>
        <div className="container">
          <p>© 2025 InsectaTech Private Limited. - All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
