import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import classes from './Home.module.css';

const metrics = [
  { value: '10+', label: 'countries served' },
  { value: '5', label: 'continents covered' },
  { value: '6', label: 'industry sectors' },
];

const categoryBadges = [
  'Agriculture',
  'Animal Feed',
  'Bio-Energy',
  'Industrial Goods',
  'Textiles',
  'Healthcare',
  'Sustainability',
  'Global Trade',
];

const valuePillars = [
  {
    title: 'Reliable Sourcing',
    text: 'Direct access to vetted Indian producers and suppliers with consistent quality control.'
  },
  {
    title: 'Regulatory Confidence',
    text: 'IEC, FSSAI, and APEDA-backed compliance for smoother international trade flows.'
  },
  {
    title: 'Logistics Readiness',
    text: 'Export-focused coordination for timely shipment planning and dependable delivery.'
  }
];

const trustStats = [
  { value: '10+', label: 'Countries served' },
  { value: '5', label: 'Continents reached' },
  { value: '6', label: 'Core sectors covered' }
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
          <img src="/assets/bsf_macro.png" alt="InsectaTech export operations" className={classes.bgImg} />
          <div className={classes.bgOverlay}></div>
        </motion.div>

        <motion.div className={`container ${classes.heroContent}`} style={{ opacity: heroOpacity }}>
          <motion.div className={classes.techBadge} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Global Export Excellence
          </motion.div>

          <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            Sourcing India&apos;s best for <span>global growth</span>
          </motion.h1>

          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
            A trusted multi-sector export partner delivering premium agricultural products, sustainable feed ingredients, and quality industrial goods from India to markets worldwide.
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
            <h2>Built for dependable global trade</h2>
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
            <h2>Built on trust, driven by quality</h2>
            <p>InsectaTech Exports is a Hyderabad-based multi-sector export house connecting India&apos;s rich agricultural and industrial resources with markets around the world.</p>
            <p>From premium agri commodities and animal feed ingredients to sustainable bio-energy inputs and industrial solutions, we help partners source reliably, move efficiently, and grow with confidence.</p>
            <p>Registered with IEC, FSSAI, and APEDA, we bring compliance, consistency, and commercial clarity to every shipment.</p>
            <Link to="/about-us" className={classes.inlineLink}>Discover Our Story</Link>
          </div>
        </div>
      </section>

      <section className={classes.ctaSection}>
        <div className={`container ${classes.ctaWrap}`}>
          <div>
            <span className={classes.kicker}>Ready to Partner?</span>
            <h2>Let&apos;s build a stronger supply chain together.</h2>
            <p>Whether you need premium agri products, sustainable feed inputs, or dependable industrial sourcing, we&apos;re ready to support your next order with quality and consistency.</p>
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
