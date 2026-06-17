 import React from "react";
import { motion } from "framer-motion";
import {
  Truck, MapPin, Clock, Package, AlertCircle, Sun,
  Mail, Phone, Globe, Facebook, Twitter, Instagram, Youtube
} from "lucide-react";

const ShippingPolicy = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const zones = [
    { zone: "Nairobi CBD", areas: "CBD, Westlands, Parklands", time: "1–2 Business Days", rate: "KES 200" },
    { zone: "Nairobi Suburbs", areas: "Outskirts, satellite towns", time: "1–3 Business Days", rate: "KES 300" },
    { zone: "Major Towns", areas: "Mombasa, Kisumu, Nakuru, Eldoret", time: "2–4 Business Days", rate: "KES 500" },
    { zone: "Other Towns", areas: "All other county headquarters", time: "3–5 Business Days", rate: "KES 600" },
    { zone: "Remote / Rural", areas: "Upcountry & remote areas", time: "5–7 Business Days", rate: "KES 800–1,200" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#fff0ed] pt-24 overflow-hidden">
      {/* Hero Section with Logo */}
      <section className="relative bg-gradient-to-r from-gray-900 to-black text-white py-24 overflow-hidden">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"
        />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <img
              src="https://firebasestorage.googleapis.com/v0/b/chloemall-dfe4d.firebasestorage.app/o/ChatGPT%20Image%20Apr%2010%2C%202026%2C%2012_12_33%20PM.png?alt=media&token=61e21f8c-fbec-41d3-8f93-729bf1687870"
              alt="Chloemall Logo"
              className="h-16 mx-auto mb-6"
            />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Shipping <span className="text-[#ff4500]">Policy</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
              Fast, reliable delivery of electronics and solar solutions across Kenya.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-lg text-[#ff6347]">
              <span className="bg-white/10 px-4 py-2 rounded-full">Coverage: Nationwide Kenya</span>
              <span className="bg-white/10 px-4 py-2 rounded-full">Last Updated: April 2026</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Shipping Zones Table */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
          >
            <table className="w-full">
              <thead className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] text-white">
                <tr>
                  <th className="py-4 px-6 text-left">Zone</th>
                  <th className="py-4 px-6 text-left">Areas</th>
                  <th className="py-4 px-6 text-left">Delivery Time</th>
                  <th className="py-4 px-6 text-left">Standard Rate</th>
                </tr>
              </thead>
              <tbody>
                {zones.map((zone, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-[#fff0ed] transition">
                    <td className="py-4 px-6 font-semibold">{zone.zone}</td>
                    <td className="py-4 px-6">{zone.areas}</td>
                    <td className="py-4 px-6">{zone.time}</td>
                    <td className="py-4 px-6">{zone.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-6 bg-[#fff0ed] text-gray-700">
              <p><strong>Free shipping thresholds apply:</strong> e.g. FREE over KES 5,000 for Nairobi CBD, FREE over KES 15,000 for Mombasa/Kisumu/Nakuru. Final shipping cost shown at checkout.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-12">
            {/* 01 — Order Processing Time */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#ff4500] rounded-xl flex items-center justify-center text-white font-bold text-xl">01</div>
                <h2 className="text-3xl font-bold text-gray-900">Order Processing Time</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Orders are processed within 1–2 business days of payment confirmation.</li>
                <li>Orders placed on weekends or public holidays are processed on the next business day.</li>
                <li>Cut-off time: Orders before 12:00 PM (EAT, Mon–Fri) are typically processed the same day.</li>
                <li>You will receive an order confirmation email and then a dispatch email with tracking details.</li>
              </ul>
            </motion.div>

            {/* 02 — Delivery Partners */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">02</div>
                <h2 className="text-3xl font-bold text-gray-900">Delivery Partners</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>G4S / Wells Fargo Kenya</strong> — for high-value electronics.</li>
                <li><strong>Sendy / Glovo Express</strong> — for same-day Nairobi deliveries.</li>
                <li><strong>Posta Kenya</strong> — for upcountry deliveries.</li>
                <li><strong>Our own delivery team</strong> — for Nairobi metro area.</li>
              </ul>
            </motion.div>

            {/* 03 — Order Tracking */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">03</div>
                <h2 className="text-3xl font-bold text-gray-900">Order Tracking</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Tracking number sent via email and SMS once your order is dispatched.</li>
                <li>Track directly on the courier's website using the provided tracking number.</li>
                <li>You can also check order status in your account dashboard on our website.</li>
                <li>Contact our support team at <a href="mailto:chloemallc@gmail.com" className="text-[#ff4500] underline">chloemallc@gmail.com</a> for manual tracking updates.</li>
              </ul>
            </motion.div>

            {/* 04 — Failed Deliveries */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">04</div>
                <h2 className="text-3xl font-bold text-gray-900">Failed Deliveries</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Our couriers make up to 2 delivery attempts.</li>
                <li>If the second attempt fails, item is held at the nearest depot for up to 7 days.</li>
                <li>You will be notified via SMS/email to arrange collection or re-delivery.</li>
                <li>Re-delivery fees may apply for a third attempt.</li>
                <li>Uncollected items after 7 days are returned to us — a re-shipping fee will apply.</li>
              </ul>
            </motion.div>

            {/* 05 — Damaged or Lost Shipments */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">05</div>
                <h2 className="text-3xl font-bold text-gray-900">Damaged or Lost Shipments</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Damaged on arrival:</strong> Do not accept the package. Take photos and contact us within 24 hours.</li>
                <li><strong>Lost in transit:</strong> Contact us if tracking shows no movement for 5+ business days.</li>
                <li>We will file a claim with the courier and arrange a replacement or full refund at no cost to you.</li>
              </ul>
            </motion.div>

            {/* 06 — Solar Equipment & Large Items */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-yellow-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">06</div>
                <h2 className="text-3xl font-bold text-gray-900">Solar Equipment & Large Items</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Delivery timelines may be longer — we will communicate this at time of order.</li>
                <li>A separate shipping quote may be provided for very large orders.</li>
                <li>Professional installation is available for solar systems — contact us for a quote.</li>
                <li>Delivery to ground floor only unless prior arrangements are made.</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Shipping Support Contact */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-3xl p-12 text-white"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Shipping Support</h2>
              <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
                <a href="mailto:chloemallc@gmail.com" className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#ff4500] rounded-xl font-semibold hover:bg-gray-100 transition">
                  <Mail size={20} /> chloemallc@gmail.com
                </a>
                <a href="tel:+254702751701" className="flex items-center justify-center gap-2 px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition">
                  <Phone size={20} /> +254 702 751701
                </a>
              </div>
              <p className="text-orange-100">Business Hours: Monday–Saturday, 8 AM – 6 PM EAT</p>
              <p className="text-orange-100 mt-2">Coverage: Nationwide Kenya</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="text-center py-6 text-gray-500 border-t border-gray-200">
        Chloemall | Shipping Policy | Page 2
      </div>
    </div>
  );
};

export default ShippingPolicy;