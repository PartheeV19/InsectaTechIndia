import React from 'react';
import { motion } from 'framer-motion';
import classes from './About.module.css';

const timeline = [
  {
    year: '2024',
    title: 'Foundation in BSFL innovation',
    text: 'InsectaTech began building its focus around black soldier fly larvae as a premium protein and nutrition platform for modern feed applications.'
  },
  {
    year: '2025',
    title: 'Expansion of production capabilities',
    text: 'We strengthened our processing focus across protein ingredients, feed-ready outputs, and value-added nutritional product lines.'
  },
  {
    year: '2026',
    title: 'Manufacturing for quality and consistency',
    text: 'Our operations continue to evolve around disciplined production, traceability, and sustainable performance for ingredient buyers and formulation partners.'
  }
];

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
            Manufacturing smarter protein for a more sustainable future.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className={classes.subtitle}
          >
            InsectaTech develops BSFL-based nutrition inputs with a focus on quality, consistency, and circular production for feed and agri-focused industries.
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
                To become a trusted BSFL protein manufacturing company delivering dependable quality, sustainable value, and performance-driven nutrition inputs for modern industries.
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
                To build high-quality BSFL protein and agri-value solutions through disciplined manufacturing, responsible bioconversion, and process control for feed, nutrition, and sustainable growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={classes.timelineSection}>
        <div className="container">
          <div className={classes.sectionHeader}>
            <span className={classes.kicker}>Our journey</span>
            <h2>Growth from 2024 onward</h2>
          </div>

          <div className={classes.timelineList}>
            {timeline.map((item) => (
              <motion.div
                key={item.year}
                className={classes.timelineItem}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
              >
                <div className={classes.yearColumn}>{item.year}</div>
                <div className={classes.timelineContent}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
