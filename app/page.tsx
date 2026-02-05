"use client"; // required for Framer Motion in Next.js App Router

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main>
  <motion.div
  className="absolute top-0 left-1/2 w-96 h-96 bg-yellow-100 rounded-full -z-10"
  animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
  transition={{ duration: 10, repeat: Infinity, repeatType: "loop" }}
/>

      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-semibold max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Professional Investment Services Designed to Protect and Grow Your
          Wealth
        </motion.h1>

        <motion.p
          className="mt-6 text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Readings Investment is a SEC-licensed investment company providing
          equities, fixed income, portfolio management, and financial advisory
          services to retail investors in Nigeria.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Link
            href="/book-call"
            className="inline-block mt-10 bg-gray-900 text-white px-8 py-4 rounded-md"
          >
           <motion.button
  whileHover={{ scale: 1.05, boxShadow: "0px 8px 15px rgba(0,0,0,0.2)" }}
  whileTap={{ scale: 0.95 }}
  className="bg-gray-900 text-white px-6 py-3 rounded-md"
>
  Book a Consultation
</motion.button>

          </Link>
        </motion.div>
      </section>
      <section className="bg-gray-50 py-20">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-semibold text-center">Our Core Services</h2>

    <div className="grid md:grid-cols-3 gap-8 mt-12">
      {[
        "Securities Dealing (Equities & Fixed Income)",
        "Portfolio Management",
        "Financial Advisory",
        "Asset Recovery",
        "Registrar Liaison Services",
      ].map((service, i) => (
        <motion.div
          key={service}
          className="bg-white p-6 rounded-lg border"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, duration: 0.6 }}
        >
          <p className="font-medium">{service}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>

    </main>

    
  );
}
