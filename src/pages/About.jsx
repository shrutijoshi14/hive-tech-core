import { motion } from "framer-motion";
import "../styles/About.css";

import logo from "../assets/logo.png";
import officeImg2 from "../assets/office2.png";

export default function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const slideLeft = {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };

  const slideRight = {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };

  return (
    <main className="about-wrapper">
      {/* ACT 1 — HERO */}
      <section className="about-hero">
        <motion.h1
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          About hiveTechCore
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          We don’t just build websites — we build digital foundations for growth.
        </motion.p>
      </section>

      {/* ACT 2 — WHO WE ARE (HERO STYLE) */}
      <section className="story-origin">
        <motion.div
          className="story-bg"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.25, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
         </motion.div>

        <motion.div
          className="story-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2>Who We Are</h2>
          <p>
            hiveTechCore is an online technology solutions company focused on
            helping businesses build and scale their digital presence. We deliver
            reliable IT services through remote collaboration, ensuring
            flexibility, efficiency, and consistent quality.
            <br /><br />
            Our team works with startups, small businesses, and growing
            enterprises to design, develop, and support secure, user-friendly,
            and future-ready digital products. Technology should always drive
            measurable business impact.
          </p>
        </motion.div>
      </section>

      {/* ACT 3 — WHAT WE DO */}
      <section className="story-capability">
        <motion.div
          className="cap-text"
          initial="hidden"
          whileInView="visible"
          variants={slideLeft}
          viewport={{ once: true }}
        >
          <h2>What We Do</h2>
          <p>
            We provide end-to-end digital services including website development,
            UI/UX design, scalable React applications, and long-term technical
            support.
            <br /><br />
            Our approach is transparent, client-centric, and growth-focused —
            building solutions that evolve with your business.
          </p>
        </motion.div>

        <motion.div
          className="cap-image"
          initial="hidden"
          whileInView="visible"
          variants={slideRight}
          viewport={{ once: true }}
        >
          <img src={officeImg2} alt="Team at work" />
        </motion.div>
      </section>

      {/* ACT 4 — BELIEF / FEATURES */}
      <section className="story-belief">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Helping Businesses Grow Faster
        </motion.h2>

        <div className="belief-grid">
          {[
            "Professional Team",
            "Target Oriented",
            "Growth Focused",
          ].map((item) => (
            <motion.div
              key={item}
              className="belief-card"
              whileHover={{ scale: 1.1, y: -10 }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
