import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import classes from './Home.module.css';

const categoryBadges = [
  'BSFL Protein',
  'Animal Nutrition',
  'Feed Ingredients',
  'Sustainability',
  'Circular Manufacturing',
  'Quality Control',
  'Bio-Based Inputs',
  'Research & Development',
];

const valuePillars = [
  {
    title: 'Controlled BSFL Production',
    text: 'Precision-driven insect rearing and processing for consistent quality, traceability, and performance in every batch.'
  },
  {
    title: 'Protein Quality Standards',
    text: 'Formulated to meet the nutritional and safety expectations of feed, pet, and agri-focused product applications.'
  },
  {
    title: 'Sustainable Circular Manufacturing',
    text: 'A disciplined bioconversion model that transforms organic inputs into high-value protein and soil-ready by-products.'
  }
];

const trustStats = [
  { value: 'BSFL', label: 'Core focus' },
  { value: 'Feed', label: 'Grade nutrition' },
  { value: 'Quality', label: 'Driven processing' }
];


const Home = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start']
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ['0vh', '24vh']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3]);

  return (
    <div className={classes.homeWrapper} ref={container}>
      <section className={classes.hero}>
        <motion.div className={classes.heroBg} style={{ y: heroY }}>
          <img src="/assets/bsf_macro.png" alt="BSFL protein manufacturing" className={classes.bgImg} />
          <div className={classes.bgOverlay}></div>
        </motion.div>

        <motion.div className={`container ${classes.heroContent}`} style={{ opacity: heroOpacity }}>
          <motion.div className={classes.techBadge} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            BSFL Protein Manufacturing
          </motion.div>

          <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            Better nutrition starts with <span>smarter protein</span>
          </motion.h1>

          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
            InsectaTech India develops high-quality BSFL-based ingredients for modern animal nutrition, sustainable feed formulation, and circular production processes.
          </motion.p>

          <motion.div className={classes.ctaRow} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
            <Link to="/products" className={classes.primaryCta}>Explore Products</Link>
            <Link to="/contact-us" className={classes.secondaryCta}>Request a Quote</Link>
          </motion.div>
        </motion.div>
      </section>

      <section className={classes.badgeStrip}>
        <div className={`container ${classes.badgeRow}`}>
          {categoryBadges.map((item) => (
            <span key={item} className={classes.bubble}>{item}</span>
          ))}
        </div>
      </section>

      <section className={classes.valueSection}>
        <div className={`container ${classes.valueWrap}`}>
          <div className={classes.sectionIntro}>
            <span className={classes.kicker}>What Sets Us Apart</span>
            <h2>Precision manufacturing for high-performance nutrition</h2>
          </div>

          <div className={classes.valueGrid}>
            {valuePillars.map((item) => (
              <div key={item.title} className={classes.valueCard}>
                <div className={classes.valueNumber}>0{valuePillars.indexOf(item) + 1}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={classes.statsSection}>
        <div className={`container ${classes.statsGrid}`}>
          {trustStats.map((item) => (
            <div key={item.label} className={classes.statCard}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={classes.aboutSection}>
        <div className={`container ${classes.aboutGrid}`}>
          <div className={classes.aboutImageWrap}>
            <img src="/assets/bsf_facility.png" alt="Modern export warehouse" className={classes.aboutImage} />
          </div>

          <div className={classes.aboutCopy}>
            <span className={classes.kicker}>01 — About Us</span>
            <h2>Built around BSFL innovation and responsible processing</h2>
            <p>InsectaTech India is focused on premium black soldier fly larvae-based manufacturing for modern feed and nutrition applications.</p>
            <p>Our work centers on protein-rich ingredients, circular bioconversion, and reliable quality systems designed to support animal nutrition, sustainable sourcing, and performance-focused formulation.</p>
            <p>From raw material handling to finished protein products, we believe in disciplined manufacturing, transparent process control, and long-term value creation.</p>
            <Link to="/about-us" className={classes.inlineLink}>Discover Our Story</Link>
          </div>
        </div>
      </section>

      <section className={classes.ctaSection}>
        <div className={`container ${classes.ctaWrap}`}>
          <div>
            <span className={classes.kicker}>Ready to Partner?</span>
            <h2>Let&apos;s build better nutrition together.</h2>
            <p>Whether you need BSFL protein ingredients, feed-ready nutrition solutions, or manufacturing support for high-performance formulations, we&apos;re ready to support your next production requirement.</p>
          </div>
          <div className={classes.ctaActions}>
            <Link to="/contact-us" className={classes.primaryCta}>Get in Touch</Link>
            <Link to="/products" className={classes.secondaryCta}>View Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
