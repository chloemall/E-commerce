 import React from "react";
import { motion } from "framer-motion";
import {
  Shield, Lock, Eye, Cookie, Database, UserCheck, Clock, AlertCircle,
  Mail, Phone, MapPin, Globe, Facebook, Twitter, Instagram, Youtube
} from "lucide-react";

const PrivacyPolicy = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const summaryCards = [
    { icon: <Shield size={24} />, title: "Your Data is Safe", desc: "We never sell your personal information.", color: "from-[#ff4500] to-[#ff6347]" },
    { icon: <Lock size={24} />, title: "Secure Processing", desc: "PCI-DSS compliant payment gateways.", color: "from-green-500 to-emerald-400" },
    { icon: <Eye size={24} />, title: "Full Control", desc: "Access, correct, or delete your data anytime.", color: "from-purple-500 to-pink-400" },
    { icon: <Clock size={24} />, title: "Retention Period", desc: "Order records kept for 7 years (tax law).", color: "from-orange-500 to-yellow-400" },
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
              Privacy <span className="text-[#ff4500]">Policy</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
              How we collect, use, and protect your personal information.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-lg text-[#ff6347]">
              <span className="bg-white/10 px-4 py-2 rounded-full">Last Updated: April 2026</span>
              <span className="bg-white/10 px-4 py-2 rounded-full">Jurisdiction: Republic of Kenya</span>
            </div>
            <div className="mt-6 bg-black/30 p-4 rounded-xl max-w-2xl mx-auto">
              <p className="text-gray-200">
                <span className="font-bold">Plain Summary:</span> We collect only what we need to process your orders. We never sell your data. You have full rights to access, correct, or delete your information.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {summaryCards.map((card, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all text-center border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center mx-auto mb-6 text-white`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-12">
            {/* 01 — Information We Collect */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#ff4500] rounded-xl flex items-center justify-center text-white font-bold text-xl">01</div>
                <h2 className="text-3xl font-bold text-gray-900">Information We Collect</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Full name, email address, phone number, and billing/shipping address when placing an order.</li>
                <li>Payment information — processed securely via our payment processor. We do not store full card details.</li>
                <li>Account registration details if you create an account.</li>
                <li>IP address, browser type, device identifiers, pages visited, and cookie identifiers (collected automatically).</li>
              </ul>
            </motion.div>

            {/* 02 — How We Use Your Information */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">02</div>
                <h2 className="text-3xl font-bold text-gray-900">How We Use Your Information</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Process, fulfil, and deliver your orders, including sending order confirmations and shipping updates.</li>
                <li>Handle returns, refunds, and warranty claims.</li>
                <li>Prevent fraud and verify payment authenticity.</li>
                <li>Send transactional emails (order receipts, delivery notifications).</li>
                <li>Send marketing communications only if you have opted in.</li>
                <li>Comply with legal obligations under Kenyan law and applicable international regulations.</li>
              </ul>
            </motion.div>

            {/* 03 — Sharing of Information */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">03</div>
                <h2 className="text-3xl font-bold text-gray-900">Sharing of Information</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Payment Processors</strong> (e.g. M-Pesa, bank gateways) — PCI-DSS compliant, for transaction processing only.</li>
                <li><strong>Delivery & logistics partners</strong> — to arrange delivery of your order across Kenya.</li>
                <li><strong>IT & hosting providers</strong> — who help us operate our website and store data securely.</li>
                <li><strong>Legal authorities</strong> — where required by Kenyan law, court order, or regulatory requirement.</li>
                <li className="font-semibold text-[#ff4500]">We do NOT sell, rent, or trade your personal information.</li>
              </ul>
            </motion.div>

            {/* 04 — Cookies & Tracking */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-yellow-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">04</div>
                <h2 className="text-3xl font-bold text-gray-900">Cookies & Tracking</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Essential Cookies</strong> — required for the website to function (shopping cart, login sessions).</li>
                <li><strong>Analytics Cookies</strong> — help us understand how customers use our site (e.g. Google Analytics).</li>
                <li><strong>Marketing Cookies</strong> — used to show relevant advertisements if you have consented.</li>
                <li>You may disable non-essential cookies through your browser settings.</li>
              </ul>
            </motion.div>

            {/* 05 — Data Security */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">05</div>
                <h2 className="text-3xl font-bold text-gray-900">Data Security</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>SSL/TLS encryption for all data transmitted between your browser and our website (HTTPS).</li>
                <li>PCI-DSS compliant payment processing — we never store full card numbers on our servers.</li>
                <li>Access controls limiting who within our team can view customer data.</li>
                <li>Regular security assessments and software updates.</li>
                <li>Secure data storage with encrypted databases.</li>
              </ul>
            </motion.div>

            {/* 06 — Your Rights */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">06</div>
                <h2 className="text-3xl font-bold text-gray-900">Your Rights</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Right to Access</strong> — request a copy of the personal data we hold about you.</li>
                <li><strong>Right to Rectification</strong> — request correction of inaccurate or incomplete data.</li>
                <li><strong>Right to Erasure</strong> — request deletion of your personal data (subject to legal obligations).</li>
                <li><strong>Right to Withdraw Consent</strong> — opt out of marketing communications at any time.</li>
                <li>To exercise any of these rights, contact: <a href="mailto:chloemallc@gmail.com" className="text-[#ff4500] underline">chloemallc@gmail.com</a></li>
              </ul>
            </motion.div>

            {/* 07 — Data Retention */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-pink-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">07</div>
                <h2 className="text-3xl font-bold text-gray-900">Data Retention</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Order and transaction records: 7 years (as required by Kenyan tax law).</li>
                <li>Customer account data: Until account deletion is requested.</li>
                <li>Marketing consent records: Until consent is withdrawn.</li>
                <li>Website analytics data: 26 months (anonymised).</li>
              </ul>
            </motion.div>

            {/* 08 — Children's Privacy */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">08</div>
                <h2 className="text-3xl font-bold text-gray-900">Children's Privacy</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Chloemall is not directed at children under the age of 18.</li>
                <li>We do not knowingly collect personal information from minors.</li>
                <li>If you believe we have inadvertently collected data from a minor, contact us immediately at <a href="mailto:chloemallc@gmail.com" className="text-[#ff4500] underline">chloemallc@gmail.com</a>.</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-3xl p-12 text-white"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Privacy Questions?</h2>
              <p className="text-xl mb-8">Our Data Protection Officer is ready to assist.</p>
              <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
                <a href="mailto:chloemallc@gmail.com" className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#ff4500] rounded-xl font-semibold hover:bg-gray-100 transition">
                  <Mail size={20} /> chloemallc@gmail.com
                </a>
                <a href="tel:+254702751701" className="flex items-center justify-center gap-2 px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition">
                  <Phone size={20} /> +254 702 751701
                </a>
              </div>
              <p className="text-orange-100">Response Time: Within 30 business days</p>
              <p className="text-orange-100 mt-2">Karen Nairobi, Tana house 3rd floor, Kenya</p>
              <p className="text-orange-100 mt-2">Governing Law: Republic of Kenya</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="text-center py-6 text-gray-500 border-t border-gray-200">
        Chloemall | Privacy Policy | Page 2
      </div>
    </div>
  );
};

export default PrivacyPolicy;