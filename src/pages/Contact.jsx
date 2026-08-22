import React from 'react';
import { motion } from 'framer-motion';
import classes from './Contact.module.css';

const Contact = () => {
  return (
    <div className={classes.contactWrapper}>
      <div className={`container ${classes.contactContainer}`}>
        <motion.div 
          className={classes.contactInfo}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Let's work together.</h1>
          <p className={classes.subtitle}>
            Ready to discuss BSFL protein manufacturing, feed ingredients, or custom nutrition requirements? Reach out to our team today.
          </p>

          <div className={classes.details}>
            <div className={classes.detailItem}>
              <h3>Phone</h3>
              <a href="tel:+917396600114">+91 73966 00114</a>
            </div>
            <div className={classes.detailItem}>
              <h3>Email</h3>
              <a href="mailto:info@insectatechindia.com">info@insectatechindia.com</a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className={classes.contactFormWrapper}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form className={classes.contactForm} onSubmit={(e) => e.preventDefault()}>
            <div className={classes.formGroup}>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="John Doe" />
            </div>
            
            <div className={classes.formGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="john@company.com" />
            </div>

            <div className={classes.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="How can we help you?"></textarea>
            </div>

            <button type="submit" className={classes.submitBtn}>
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
