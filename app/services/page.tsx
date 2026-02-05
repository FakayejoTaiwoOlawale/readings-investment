"use client";

import { motion } from "framer-motion";

export default function ServicesPage() {
  const services = [
    {
      title: "Securities Dealing (Equities & Fixed Income)",
      description:
        "Professional trading services in equities and fixed income instruments, helping clients diversify portfolios and manage risk.",
    },
    {
      title: "Portfolio Management",
      description:
        "Tailored strategies for individual goals, focused on growth and risk management.",
    },
    {
      title: "Financial Advisory",
      description:
        "Personalized guidance to make informed investment, savings, and wealth decisions.",
    },
    {
      title: "Asset Recovery",
      description:
        "Professional support to recover and safeguard your assets efficiently.",
    },
    {
      title: "Registrar Liaison Services",
      description:
        "Simplified communication and compliance between clients and registrars.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto px-6 py-24">
      {/* Hero Section */}
      <motion.section
        className="text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-5xl font-semibold">Our Core Services</h1>
        <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
          At Readings Investment, we provide a full suite of investment services
          designed for retail investors in Nigeria. Each service is delivered
          with professionalism, transparency, and a focus on protecting your
          wealth.
        </p>
      </motion.section>

      {/* Services Grid */}
      <motion.section
        className="mt-16 grid md:grid-cols-2 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.2 },
          },
        }}
      >
        {services.map((service) => (
          <motion.div
            key={service.title}
            className="bg-white p-8 rounded-lg shadow-md border"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4">{service.title}</h2>
            <p className="text-gray-700">{service.description}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Call to Action */}
      <motion.section
        className="mt-20 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="text-gray-700 max-w-2xl mx-auto mb-6">
          Ready to grow your wealth with professional investment services? Book
          a consultation with our advisors today.
        </p>
        <motion.a
          href="/book-call"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gray-900 text-white px-8 py-4 rounded-md inline-block"
        >
          Book a Consultation
        </motion.a>
      </motion.section>
    </main>
  );
}
