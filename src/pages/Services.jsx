import ServiceCard from "../components/ServiceCard";
import "../styles/Services.css";

import basic from "../assets/basic.png";
import standard from "../assets/standard.png";
import redesign from "../assets/redesign.png";
import maintenance from "../assets/maintenance.png";
import custom from "../assets/custom.png";
import landing from "../assets/landing.png";
import ecommerce from "../assets/ecommerce.png";

const services = [
  {
    id: 1,
    title: "Basic Business Website",
    price: "Starting ₹10,000",
    img: basic,
  },
  {
    id: 2,
    title: "Standard Business Website",
    price: "Starting ₹22,000",
    img: standard,
  },
  {
    id: 3,
    title: "Website Redesign & Optimization",
    price: "Starting ₹18,000",
    img: redesign,
  },
  {
    id: 4,
    title: "Website Maintenance & Support",
    price: "Starting ₹2,000",
    img: maintenance,
  },
  {
    id: 5,
    title: "Custom Website Development",
    price: "Starting ₹30,000",
    img: custom,
  },
  {
    id: 6,
    title: "Landing Pages for Lead Generation",
    price: "Starting ₹8,000",
    img: landing,
  },
  {
    id: 7,
    title: "E-commerce Solution",
    price: "Starting ₹45,000",
    img: ecommerce,
  },
];

export default function Services() {
  return (
    <section className="services">
      <h1>What We Do For You</h1>
      <p>
        From simple business websites to custom platforms and e-commerce
        solutions, we build digital products that grow your business.
      </p>

      <div className="service-grid">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
