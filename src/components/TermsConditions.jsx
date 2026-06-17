 import React from "react";
import { motion } from "framer-motion";
import {
  FileText, Shield, Package, Truck, RefreshCw, Lock, Scale, Mail,
  Phone, MapPin, Globe, Facebook, Twitter, Instagram, Youtube
} from "lucide-react";

const TermsConditions = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const businessInfo = [
    { label: "Trading Name", value: "Chloemall" },
    { label: "Website", value: "www.chloemall.com" },
    { label: "Registered Address", value: "Karen Nairobi, Tana house 3rd floor, Kenya" },
    { label: "Email", value: "chloemallc@gmail.com" },
    { label: "Phone", value: "+254 702 751701" },
    { label: "Jurisdiction", value: "Republic of Kenya" },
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
              Terms & <span className="text-[#ff4500]">Conditions</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
              Please read these terms carefully before using our website or placing an order.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-lg text-[#ff6347]">
              <span className="bg-white/10 px-4 py-2 rounded-full">Last Updated: April 2026</span>
              <span className="bg-white/10 px-4 py-2 rounded-full">Governing Law: Republic of Kenya</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Business Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {businessInfo.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <h3 className="text-sm text-gray-500 mb-1">{item.label}</h3>
                <p className="font-semibold text-gray-900">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <p className="text-gray-700">
              By accessing our website or placing an order, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our website or services.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-12">
            {/* 01 — Acceptance of Terms */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[#ff4500] rounded-xl flex items-center justify-center text-white font-bold text-xl">01</div>
                <h2 className="text-3xl font-bold text-gray-900">Acceptance of Terms</h2>
              </div>
              <p className="text-gray-700">
                These Terms govern your use of www.chloemall.com and the purchase of products through our platform. By browsing our website, creating an account, or placing an order, you confirm you are at least 18 years of age and have the legal capacity to enter into a binding agreement. We reserve the right to amend these Terms at any time.
              </p>
            </motion.div>

            {/* 02 — Products & Pricing */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">02</div>
                <h2 className="text-3xl font-bold text-gray-900">Products & Pricing</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>All prices are in Kenyan Shillings (KES) inclusive of applicable taxes unless stated otherwise.</li>
                <li>We reserve the right to change prices at any time without prior notice.</li>
                <li>Price changes will not affect orders that have already been confirmed and paid.</li>
                <li>In the event of a pricing error, we will notify you before processing your order.</li>
                <li>Product availability is not guaranteed — items may become out of stock after your order is placed.</li>
              </ul>
            </motion.div>

            {/* 03 — Orders & Payment */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">03</div>
                <h2 className="text-3xl font-bold text-gray-900">Orders & Payment</h2>
              </div>
              <p className="text-gray-700 mb-4">
                Your order is confirmed only when you receive an order confirmation email. We reserve the right to refuse or cancel any order for reasons including product unavailability, suspected fraud, or errors in pricing.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Accepted:</strong> M-Pesa (Lipa Na M-Pesa), Visa and Mastercard, Bank transfer.</li>
                <li>All card payments are processed through our secure, PCI-DSS compliant payment gateway.</li>
                <li>We do not store your card details on our servers.</li>
                <li>Payment must be received in full before orders are processed and dispatched.</li>
              </ul>
            </motion.div>

            {/* 04 — Delivery */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">04</div>
                <h2 className="text-3xl font-bold text-gray-900">Delivery</h2>
              </div>
              <p className="text-gray-700">
                Delivery terms, timelines, and costs are governed by our Shipping Policy available at <a href="#" className="text-[#ff4500] underline">www.chloemall.com/shipping-policy</a>. Risk of loss and title for purchased items pass to you upon delivery to the address provided.
              </p>
            </motion.div>

            {/* 05 — Returns & Refunds */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">05</div>
                <h2 className="text-3xl font-bold text-gray-900">Returns & Refunds</h2>
              </div>
              <p className="text-gray-700">
                Our Returns and Refund Policy (<a href="#" className="text-[#ff4500] underline">www.chloemall.com/returns-policy</a>) applies. Eligible items may be returned within 14 days of delivery subject to the stated conditions. Refunds are processed to the original payment method within 7 business days of approved return.
              </p>
            </motion.div>

            {/* 06 — Intellectual Property */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">06</div>
                <h2 className="text-3xl font-bold text-gray-900">Intellectual Property</h2>
              </div>
              <p className="text-gray-700">
                All content on this website is the property of Chloemall and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our express written permission.
              </p>
            </motion.div>

            {/* 07 — Limitation of Liability */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-pink-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">07</div>
                <h2 className="text-3xl font-bold text-gray-900">Limitation of Liability</h2>
              </div>
              <p className="text-gray-700">
                To the fullest extent permitted by Kenyan law, Chloemall shall not be liable for any indirect, incidental, or consequential damages. Our total liability shall not exceed the amount paid by you for the products in question. Nothing herein limits our liability for death or personal injury caused by our negligence.
              </p>
            </motion.div>

            {/* 08 — Governing Law */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#fff0ed] to-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">08</div>
                <h2 className="text-3xl font-bold text-gray-900">Governing Law</h2>
              </div>
              <p className="text-gray-700">
                These Terms are governed by the laws of the Republic of Kenya. Any disputes shall be subject to the exclusive jurisdiction of the Kenyan courts.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Legal Enquiries Contact */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-3xl p-12 text-white"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Legal Enquiries</h2>
              <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
                <a href="mailto:chloemallc@gmail.com" className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#ff4500] rounded-xl font-semibold hover:bg-gray-100 transition">
                  <Mail size={20} /> chloemallc@gmail.com
                </a>
              </div>
              <p className="text-orange-100">Karen Nairobi, Tana house 3rd floor, Kenya</p>
              <p className="text-orange-100 mt-2">Hours: Monday–Saturday, 8 AM – 6 PM EAT</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="text-center py-6 text-gray-500 border-t border-gray-200">
        Chloemall | Terms & Conditions | Page 3
      </div>
    </div>
  );
};

export default TermsConditions;