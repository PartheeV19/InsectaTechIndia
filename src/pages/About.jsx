import React from 'react';
import { motion } from 'framer-motion';
import classes from './About.module.css';

const timeline = [
  {
    year: '2024',
    title: 'Foundation and strategic direction',
    text: 'InsectaTech set its focus on sustainable agri and bio-based exports, building the foundation for a multi-sector export model rooted in innovation and compliance.'
  },
  {
    year: '2025',
    title: 'Expansion into feed and fertilizer markets',
    text: 'We scaled from core insect-based operations into wider product categories, strengthening supply partnerships and export readiness across agriculture and industrial inputs.'
  },
  {
    year: '2026',
    title: 'Global export growth and export excellence',
    text: 'Our operations continue to evolve toward broader international reach, quality assurance, and strategic market access for premium Indian-origin goods.'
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
            Exporting the best of India to a changing world.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className={classes.subtitle}
          >
            InsectaTech connects reliable sourcing, quality assurance, and international trade expertise across high-growth sectors.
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
                To become a dependable export partner for global buyers seeking quality, consistency, and value from India&apos;s most promising sectors.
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
                To connect Indian producers with international markets through responsible sourcing, quality assurance, and export-ready execution across agriculture, feed, bio-based products, and industrial supply.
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
