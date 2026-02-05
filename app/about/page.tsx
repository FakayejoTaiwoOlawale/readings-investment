"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  const values = [
    {
      title: "Transparency",
      description:
        "We provide clear communication and reporting, ensuring clients always know where and how their funds are invested.",
    },
    {
      title: "Compliance",
      description:
        "We strictly adhere to SEC regulations and best industry practices to protect our clients and our reputation.",
    },
    {
      title: "Client-Centric",
      description:
        "Our clients’ goals drive our strategies. Personalized attention ensures every investor feels valued and understood.",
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
        <h1 className="text-4xl md:text-5xl font-semibold">
          About Readings Investment
        </h1>
        <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
          Readings Investment is a SEC-licensed and CAC-registered investment
          company committed to providing safe, transparent, and profitable
          investment solutions to retail investors in Nigeria.
        </p>
      </motion.section>

      {/* Mission */}
      <motion.section
        className="mt-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-700">
          Our mission is to democratize investment opportunities, ensuring that
          every retail investor has access to professional-grade portfolio
          management, financial advisory, and securities services.
        </p>
      </motion.section>

      {/* Vision */}
      <motion.section
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
        <p className="text-gray-700">
          To be the leading trusted investment partner for retail investors in
          Nigeria, empowering our clients to achieve their financial goals with
          confidence and peace of mind.
        </p>
      </motion.section>

      {/* Values */}
      <motion.section
        className="mt-12 grid md:grid-cols-3 gap-8 text-center"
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
        {values.map((value) => (
          <motion.div
            key={value.title}
            className="p-6 bg-gray-50 rounded-lg shadow-sm"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
            <p className="text-gray-600">{value.description}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Regulatory Assurance */}
      <motion.section
        className="mt-16 text-center bg-gray-50 p-10 rounded-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h2 className="text-2xl font-semibold mb-4">Regulatory Assurance</h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Readings Investment is fully registered with the Corporate Affairs
          Commission (CAC) and licensed by the Securities and Exchange
          Commission (SEC). We follow all regulatory guidelines to ensure your
          funds are secure.
        </p>
      </motion.section>
    </main>
  );
}
