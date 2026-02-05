"use client";

import { useState } from "react";

export default function BookCallPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok) {
        setSent(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setError(result.message || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to send email. Please try again.");
    }
  };

  return (
    <main className="max-w-3xl mx-auto px-6 py-24">
      <h1 className="text-3xl font-semibold mb-6 text-center">Book a Consultation</h1>

      {sent && (
        <p className="text-green-600 text-center mb-6">
          Your request has been sent! We'll get back to you shortly.
        </p>
      )}

      {error && (
        <p className="text-red-600 text-center mb-6">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          value={formData.phone}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />
        <textarea
          name="message"
          placeholder="Message (Optional)"
          value={formData.message}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />
        <button
          type="submit"
          disabled={sent}
          className="bg-gray-900 text-white px-6 py-3 rounded-md disabled:opacity-50"
        >
          Submit
        </button>
      </form>
    </main>
  );
}
