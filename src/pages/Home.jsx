import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Bee from "../components/Bee.jsx";
import "../styles/Home.css";

/* ------------------ ANIMATIONS ------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

/* ------------------ INTERNAL COMPONENT ------------------ */
function ServerErrorSection() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="error-wrapper">
      <div className={`error-card ${show ? "pop-in" : ""}`}>
        <div className="error-code">Page Not Found (404)</div>

        <div className="error-title">
          Looking to grow your business online?
        </div>

        <p className="error-text">
          Explore our services and portfolio to see how we create fast, modern,
          and reliable websites for businesses.
        </p>

        <div className="error-actions">
          <Link to="/About" className="btn-primary">About us</Link>
          <Link to="/services" className="btn-outline">Our Services</Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------ HOME ------------------ */
export default function Home() {
  return (
    <main className="home">

       <ServerErrorSection />

      {/* HERO */}
      <section className="hero-awakening">
        <motion.div
          className="bee-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Bee />
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1>
          We build modern, scalable websites that <span>help businesses</span> grow faster and smarter.
          
          </h1>

          <p>
          We design and build high-performance, scalable React.js websites that grow with your business.
          </p>

          <Link to="/services">
            <motion.button
              className="cta-btn glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              See Our Services
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="services">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible">
          What We Do
        </motion.h2>

        <motion.div
          className="service-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
        >
          {[
            "Custom Website Development",
            "Landing Pages for Lead Generation",
            "Website Redesign & Optimization",
            "Website Maintenance & Support",
           ].map((service) => (
            <motion.div key={service} className="card" variants={fadeUp}>
              {service}
            </motion.div>
          ))}
        </motion.div>
      </section>

     {/* WORK */}
<section className="work">
  <motion.h2
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
  >
    Featured Work
  </motion.h2>

  <div className="work-grid">
    {[
      { title: "Project Demo 1", desc: "A modern React website" },
      { title: "Project Demo 2", desc: "E-Commerce platform design" },
      // Add future projects here
    ].map((project, index) => (
      <motion.div
        key={index}
        className="work-card"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
      >
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
      </motion.div>
    ))}
  </div>

  <Link to="/work">
    <motion.button
      className="cta-btn work-btn"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      See All Projects
    </motion.button>
  </Link>
</section>


      <section className="why-us">
  <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible">
    Why Choose HiveTechCore
  </motion.h2>

  <motion.p variants={fadeUp} initial="hidden" whileInView="visible">
    At HiveTechCore, we create technology solutions that are not only robust and scalable, but also practical and aligned with your business goals. 
    <br /><br />
    Our team combines deep technical expertise with real-world business insight, ensuring every solution delivers measurable results. From strategy to deployment, we focus on quality, security, and efficiency.
    <br /><br />
    By leveraging modern tools and best practices, HiveTechCore helps businesses streamline operations, accelerate growth, and stay ahead in a fast-evolving digital world.
  </motion.p>

  <Link to="/about">
  <motion.button
    className="cta-btn cta-why-us"
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
  >
    Know More About Us
  </motion.button>
</Link>
</section>

{/*final-cta  */}
<section className="final-cta">
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    Share Your Vision With Us
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
  >
    Let’s collaborate to turn your idea into a digital reality. Our team is ready to help your business grow online.
  </motion.p>

  <Link to="/contact">
    <motion.button
      className="final-cta-btn"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Contact Us
    </motion.button>
  </Link>
</section>
    </main>
  );
}
