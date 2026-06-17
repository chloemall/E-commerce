 import React from "react";
import { motion } from "framer-motion";
import {
  Package, RefreshCw, Truck, Clock, CheckCircle, XCircle,
  Mail, Phone, MapPin, Globe, Facebook, Twitter, Instagram, Youtube
} from "lucide-react";

const ReturnsPolicy = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const steps = [
    { step: "1", action: "Contact us with order number & reason", timeframe: "Within 14 days of delivery", icon: <Mail /> },
    { step: "2", action: "Receive RMA (Return Authorisation) number", timeframe: "Within 2 business days", icon: <CheckCircle /> },
    { step: "3", action: "Package item & ship back to us", timeframe: "Use trackable shipping", icon: <Package /> },
    { step: "4", action: "Item inspection upon receipt", timeframe: "2–3 business days", icon: <Clock /> },
    { step: "5", action: "Refund issued to original payment method", timeframe: "Within 7 business days", icon: <RefreshCw /> },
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
              Returns & <span className="text-[#ff4500]">Refund Policy</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
              We want you to be completely satisfied with your purchase.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-lg text-[#ff6347]">
              <span className="bg-white/10 px-4 py-2 rounded-full">Return Window: 14 Days</span>
              <span className="bg-white/10 px-4 py-2 rounded-full">Last Updated: April 2026</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Steps Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-5 gap-4"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center relative"
              >
                <div className="w-12 h-12 bg-[#ff4500] rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {step.step}
                </div>
                <div className="mb-2 text-[#ff4500]">{step.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{step.action}</h3>
                <p className="text-sm text-gray-600">{step.timeframe}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-12">
            {/* 01 — Return Eligibility */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#ff4500] rounded-xl flex items-center justify-center text-white font-bold text-xl">01</div>
                <h2 className="text-3xl font-bold text-gray-900">Return Eligibility</h2>
              </div>
              <p className="text-gray-700 mb-4">You may return most items within 14 days of the delivery date, provided:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Item is unused and in original condition (or defective/faulty).</li>
                <li>Returned in original packaging with all accessories, manuals, and components.</li>
                <li>Proof of purchase (order number or receipt) is included.</li>
                <li>Return is authorised via RMA before shipping back.</li>
              </ul>
            </motion.div>

            {/* 02 — Eligible vs Non-Eligible */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">02</div>
                <h2 className="text-3xl font-bold text-gray-900">Eligible vs. Non-Eligible Items</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-green-600 mb-3 flex items-center gap-2"><CheckCircle size={20} /> Eligible for Return</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    <li>Defective or damaged on arrival</li>
                    <li>Incorrect item sent</li>
                    <li>Sealed electronics in original packaging</li>
                    <li>Solar equipment with manufacturing defects</li>
                    <li>Items not matching product description</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-red-600 mb-3 flex items-center gap-2"><XCircle size={20} /> Not Eligible</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    <li>Used, installed, or modified products</li>
                    <li>Missing packaging or accessories</li>
                    <li>Returned after 14-day window</li>
                    <li>Software/digital downloads/activated keys</li>
                    <li>Custom or specially sourced orders</li>
                    <li>Damage from misuse or accidents</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* 03 — Shipping Costs */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">03</div>
                <h2 className="text-3xl font-bold text-gray-900">Shipping Costs for Returns</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Defective, damaged, or incorrect items</strong> — Chloemall covers return shipping costs.</li>
                <li><strong>Change of mind / buyer's remorse</strong> — customer is responsible for return shipping.</li>
                <li><strong>Items damaged during original delivery</strong> — we cover all costs and arrange collection.</li>
                <li>We recommend using a trackable shipping method. We are not liable for returns lost in transit.</li>
              </ul>
            </motion.div>

            {/* 04 — Refund Timeline */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">04</div>
                <h2 className="text-3xl font-bold text-gray-900">Refund Timeline</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between border-b pb-2"><span>Item received at our warehouse</span><span className="font-semibold">Day 0</span></div>
                <div className="flex justify-between border-b pb-2"><span>Inspection completed & approval notified</span><span className="font-semibold">2–3 Business Days</span></div>
                <div className="flex justify-between border-b pb-2"><span>Refund initiated to original payment method</span><span className="font-semibold">1–2 Business Days after approval</span></div>
                <div className="flex justify-between"><span>Funds reflect in your account (M-Pesa / Bank / Card)</span><span className="font-semibold">3–7 Business Days</span></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact for Returns */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-3xl p-12 text-white"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Contact for Returns</h2>
              <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
                <a href="mailto:chloemallc@gmail.com" className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#ff4500] rounded-xl font-semibold hover:bg-gray-100 transition">
                  <Mail size={20} /> chloemallc@gmail.com
                </a>
                <a href="tel:+254702751701" className="flex items-center justify-center gap-2 px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition">
                  <Phone size={20} /> +254 702 751701
                </a>
              </div>
              <p className="text-orange-100">Business Hours: Monday–Saturday, 8 AM – 6 PM EAT</p>
              <p className="text-orange-100 mt-2">Important: Always obtain RMA before shipping.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="text-center py-6 text-gray-500 border-t border-gray-200">
        Chloemall | Returns & Refund Policy | Page 2
      </div>
    </div>
  );
};

export default ReturnsPolicy;