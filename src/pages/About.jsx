import React from 'react';
import { motion } from 'framer-motion';
import classes from './About.module.css';

const About = () => {
  return (
    <div className={classes.aboutWrapper}>
      <header className={classes.aboutHero}>
        <div className={`container ${classes.heroContent}`}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About InsectaTech
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className={classes.subtitle}
          >
            Pioneering breakthroughs in biotech to improve lives worldwide.
          </motion.p>
        </div>
      </header>

      <section className={classes.visionMission}>
        <div className="container">
          <div className={classes.grid2}>
            <motion.div 
              className={classes.card}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <h2 className={classes.accentTitle}>Our Vision</h2>
              <p>
                To craft a legacy in sustainable feed solutions, turning organic waste into insect-based proteins and setting the standard for environmental excellence through InsectaTech.
              </p>
            </motion.div>
            
            <motion.div 
              className={classes.card}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.2 }}
            >
              <h2 className={classes.accentTitle}>Our Mission</h2>
              <p>
                To deliver premium, eco-friendly BSFL products and nutrient-rich grass fertilizers, InsectaTech empowers global clients through innovative insect and larvae farming, engineering expertise, and strategic guidance—transforming organic waste into vital resources for food security and environmental resilience.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
