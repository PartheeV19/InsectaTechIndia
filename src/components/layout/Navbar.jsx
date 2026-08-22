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
          <img
            src="/assets/qt=q_95.webp"
            alt="InsectaTech Logo"
            className={classes.logoImg}
          />
        </Link>
        
        <nav className={classes.desktopNav}>
          <Link to="/" className={classes.navLink}>Home</Link>
          <Link to="/about-us" className={classes.navLink}>About Us</Link>
          <Link to="/products" className={classes.navLink}>Products</Link>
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
