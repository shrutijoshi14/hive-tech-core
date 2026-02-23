import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import "../styles/Contact.css";

export default function Contact() {
  const location = useLocation();
  const data = location.state;

  // ✅ UI STATE ONLY (logic untouched)
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // ===============================
  // ANIMATION VARIANTS
  // ===============================
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  };

  const field = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" }
    }
  };

  const buttonAnim = {
    hover: { scale: 1.05 },
    tap: { scale: 0.96 }
  };

  // ===============================
  // SUCCESS UI
  // ===============================
  const SuccessUI = () => (
    <motion.div
      className="success-box"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="success-check"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        ✓
      </motion.div>

      <h2>Request Sent Successfully</h2>
      <p>Our team will contact you within <strong>24 hours</strong>.</p>
    </motion.div>
  );

  // ===============================
  // CASE 1 — NO SERVICE
  // ===============================
  if (!data) {
    return (
      <section className="contact">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          Contact Us
        </motion.h1>

        <motion.p className="info-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Have a project in mind? Tell us your requirement and we’ll connect.
        </motion.p>

        <AnimatePresence>
          {!submitted ? (
            <motion.form
              className="contact-form"
              variants={container}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
            >
              <motion.input variants={field} type="text" placeholder="Your Name" required />
              <motion.input variants={field} type="email" placeholder="Your Email" required />
              <motion.input variants={field} type="tel" placeholder="Phone Number" required />
              <motion.textarea variants={field} placeholder="Describe your requirement..." />

              <motion.button whileHover="hover" whileTap="tap" type="submit">
                Get Free Consultation →
              </motion.button>
            </motion.form>
          ) : (
            <SuccessUI />
          )}
        </AnimatePresence>
      </section>
    );
  }

  // ===============================
  // CASE 2 — SERVICE SELECTED
  // ===============================
  const basePrice = data.basePrice || 0;
  const addons = data.addons || [];
  const total = basePrice + addons.reduce((s, i) => s + i.price, 0);

  return (
    <section className="contact">
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        Contact Us
      </motion.h1>

      <motion.div className="price-summary" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h3>Selected Service</h3>
        <p><strong>{data.service}</strong></p>
        <p>Base Price: ₹{basePrice}</p>
        <h2>Total: ₹{total}</h2>
      </motion.div>

      <AnimatePresence>
        {!submitted ? (
          <motion.form
            className="contact-form"
            variants={container}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
          >
            <motion.input variants={field} type="text" placeholder="Your Name" required />
            <motion.input variants={field} type="email" placeholder="Your Email" required />
            <motion.input variants={field} type="tel" placeholder="Phone Number" required />
            <motion.textarea variants={field} placeholder="Any additional notes?" />

            <motion.button whileHover="hover" whileTap="tap" type="submit">
              Send Request →
            </motion.button>
          </motion.form>
        ) : (
          <SuccessUI />
        )}
      </AnimatePresence>
    </section>
  );
}
