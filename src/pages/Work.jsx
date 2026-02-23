import { motion } from "framer-motion";
import "../styles/Work.css";

export default function Work() {
  const projects = [
    {
      title: "Startup Website",
      tech: "React · SEO · CSS",
      description: "A fully responsive startup landing page with SEO optimization."
    },
    {
      title: "E-Commerce Platform",
      tech: "React · API · Payments",
      description: "A scalable online store with integrated payment gateways."
    },
    {
      title: "Landing Page",
      tech: "React · Animations",
      description: "A visually engaging landing page with smooth animations."
    },
    // Future projects can be added here
  ];

  return (
    <main className="work-page">
      {/* HERO */}
      <section className="work-hero">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          What We Build
        </motion.h1>

        <p>
          A collection of demo projects and digital solutions built with
          performance and scalability.
        </p>
      </section>

      {/* PROJECT GRID */}
      <section className="work-grid">
        {projects.map((item, index) => (
          <motion.div
            key={index}
            className="work-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <h3>{item.title}</h3>
            <span>{item.tech}</span>
            <p className="work-desc">{item.description}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
