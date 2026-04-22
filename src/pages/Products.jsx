import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import classes from './Products.module.css';

const productsList = [
  {
    id: 'live-larvae',
    name: 'Live Larvae',
    desc: 'Vibrant, nutrient-dense live black soldier fly larvae optimized for immediate feed impact. Perfect for poultry, reptiles, and active fisheries.',
    tag: 'Premium Feed'
  },
  {
    id: 'dry-larvae',
    name: 'Dry Larvae',
    desc: 'Dehydrated golden larvae offering an exceptional shelf-life while preserving the maximum protein and lipid profiles for versatile dietary integration.',
    tag: 'Extended Shelf Life'
  },
  {
    id: 'protein-meal',
    name: 'Protein Meal',
    desc: 'A highly digestible, hypoallergenic insect protein powder. An elite sustainable substitute for traditional fishmeal or soy formulations.',
    tag: 'Core Ingredient'
  },
  {
    id: 'bsfl-oil',
    name: 'BSFL Oil',
    desc: 'Rich in lauric acid and essential lipids, this high-energy organic oil promotes superior immunity and gut health in livestock and pets.',
    tag: 'Health & Immunity'
  },
  {
    id: 'frass-fertilizer',
    name: 'Frass Fertilizer',
    desc: '100% natural, premium organic fertilizer derived from larvae exuviae and digested biomass. Supercharges soil microbiome and crop yields.',
    tag: 'Agronomy'
  },
  {
    id: 'chitin',
    name: 'Chitin',
    desc: 'High-purity organic chitin extracted from the exoskeleton, serving advanced agricultural, pharmaceutical, and bio-material industries.',
    tag: 'Advanced Extract'
  }
];

const Products = () => {
  return (
    <div className={classes.productsWrapper}>
      <header className={classes.hero}>
        <div className={`container ${classes.heroContent}`}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Premium Insect <span className={classes.highlight}>Yields</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className={classes.subtitle}
          >
            A high-performance portfolio of sustainable feed and agronomy solutions derived entirely from our zero-waste bioconversion process.
          </motion.p>
        </div>
      </header>

      <section className={classes.gridSection}>
        <div className="container">
          <div className={classes.grid}>
            {productsList.map((product, i) => (
              <motion.div 
                key={product.id}
                className={classes.productCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className={classes.cardTop}>
                  <span className={classes.tag}>{product.tag}</span>
                  <h2>{product.name}</h2>
                </div>
                <div className={classes.cardBottom}>
                  <p>{product.desc}</p>
                  <Link to={`/products/${product.id}`} className={classes.detailsBtn}>
                    Explore Specs
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
