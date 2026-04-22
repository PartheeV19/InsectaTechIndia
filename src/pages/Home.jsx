import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import classes from './Home.module.css';

const Home = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start']
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ['0vh', '40vh']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const lifecycleStages = [
    {
      title: 'Precision Breeding',
      desc: 'Our controlled environment facilities ensure optimal mating and oviposition for the Black Soldier Fly, maximizing yield and genetic resilience.',
      image: '/assets/bsf_macro.png',
      accent: 'var(--accent-primary)'
    },
    {
      title: 'Bioconversion Facility',
      desc: 'Larvae aggressively process organic waste in our high-tech vertical farms, transforming environmental burden into potent biomass.',
      image: '/assets/bsf_facility.png',
      accent: 'var(--text-primary)'
    },
    {
      title: 'The Golden Harvest',
      desc: 'Extracting premium, nutrient-dense dried larvae, protein meals, and pristine frass fertilizer for sustainable agriculture.',
      image: '/assets/dried_larvae.png',
      accent: 'var(--accent-harvest)'
    }
  ];

  return (
    <div className={classes.homeWrapper} ref={container}>
      {/* Heavy BSF Macro Hero Section */}
      <section className={classes.hero}>
        <motion.div 
          className={classes.heroBg} 
          style={{ y: heroY }}
        >
          <img src="/assets/bsf_macro.png" alt="BSF Macro" className={classes.bgImg} />
          <div className={classes.bgOverlay}></div>
        </motion.div>

        <motion.div 
          className={`container ${classes.heroContent}`}
          style={{ opacity: heroOpacity }}
        >
          <motion.div className={classes.techBadge} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay: 0.1 }}>
            Sustainable Agritech Enterprise
          </motion.div>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            The Future of Protein is <span className={classes.harvestHighlight}>Grown</span>, Not Caught.
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            InsectaTech breeds, farms, and harvests massive scales of Black Soldier Fly Larvae to supercharge the global animal feed industry through pure, organic bioconversion.
          </motion.p>
        </motion.div>
      </section>

      {/* Lifecycle / Process Workflow */}
      <section className={classes.lifecycle}>
        <div className={`container ${classes.lifecycleContainer}`}>
          <div className={classes.sectionHeader}>
            <h2 className={classes.organicTitle}>The Farming Lifecycle</h2>
            <p className={classes.organicText}>A closer look at how we turn waste into premium agricultural gold.</p>
          </div>

          <div className={classes.timelineGrid}>
            {lifecycleStages.map((stage, i) => (
              <motion.div 
                key={stage.title}
                className={classes.stageCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className={classes.stageImageContainer}>
                  <img src={stage.image} alt={stage.title} className={classes.stageImg} />
                  <div className={classes.imageVignette}></div>
                </div>
                <div className={classes.stageContent} style={{ borderTop: `2px solid ${stage.accent}` }}>
                  <h3>{stage.title}</h3>
                  <p>{stage.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={classes.offerings}>
        <div className={`container ${classes.offeringsContainer}`}>
          <div className={classes.sectionHeader}>
            <h2 className={classes.organicTitle}>Premium Product Line</h2>
          </div>

          <div className={classes.grid}>
            {['Live Larvae', 'Dry Larvae', 'Protein Meal', 'BSFL Oil', 'Frass Fertilizer', 'Chitin'].map((item, i) => (
              <div key={item} className={classes.offeringRow}>
                <h3>{item}</h3>
                <Link to="/products" className={classes.exploreLink}>View Details →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
