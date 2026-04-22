import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import classes from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${classes.header} ${scrolled ? classes.scrolled : ''}`}>
      <div className={`container ${classes.navContainer}`}>
        <Link to="/" className={classes.logo}>
          Insecta<span>Tech</span>
        </Link>
        
        <nav className={classes.desktopNav}>
          <Link to="/" className={classes.navLink}>Home</Link>
          <Link to="/about-us" className={classes.navLink}>About Us</Link>
          <div className={classes.dropdown}>
            <Link to="/products" className={classes.navLink}>Products</Link>
            <div className={classes.dropdownMenu}>
              <Link to="/products/live-larvae" className={classes.dropdownItem}>Live Larvae</Link>
              <Link to="/products/dry-larvae" className={classes.dropdownItem}>Dry Larvae</Link>
              <Link to="/products/protein-meal" className={classes.dropdownItem}>Protein Meal</Link>
              <Link to="/products/bsfl-oil" className={classes.dropdownItem}>BSFL Oil</Link>
              <Link to="/products/frass-fertilizer" className={classes.dropdownItem}>Frass Fertilizer</Link>
              <Link to="/products/chitin" className={classes.dropdownItem}>Chitin</Link>
            </div>
          </div>
          <Link to="/contact-us" className={classes.navLink}>Contact Us</Link>
        </nav>

        <div className={classes.actions}>
          <Link to="/contact-us" className={classes.ctaBtn}>Get in Touch</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
