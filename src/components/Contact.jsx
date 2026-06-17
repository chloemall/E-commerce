 import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone, Mail, MapPin, Clock, Send, CheckCircle, User,
  Building, MessageCircle, Facebook, Twitter, Instagram, Youtube,
  Globe, HelpCircle, Package, Sun, RefreshCw, CreditCard, Truck
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    { icon: <Phone size={24} />, title: "Phone / WhatsApp", details: ["+254 702 751701", "254115973519"], color: "from-[#ff4500] to-[#ff6347]" },
    { icon: <Mail size={24} />, title: "Email", details: ["General: chloemallc@gmail.com"], color: "from-purple-500 to-pink-400" },
    { icon: <MapPin size={24} />, title: "Physical Address", details: ["Karen Nairobi, Tana house 3rd floor", "Nairobi, Kenya"], color: "from-green-500 to-emerald-400" },
    { icon: <Globe size={24} />, title: "Website", details: ["www.chloemall.com"], color: "from-indigo-500 to-blue-400" },
    { icon: <Clock size={24} />, title: "Business Hours", details: ["Mon–Fri: 8 AM – 6 PM EAT", "Sat: 9 AM – 4 PM EAT", "Sun: Closed", "Public Holidays: Closed"], color: "from-[#ff4500] to-[#ff8c00]" }
  ];

  const helpTopics = [
    "Order enquiries, tracking updates, and delivery status",
    "Returns, exchanges, and refund requests",
    "Product information, compatibility, and technical specifications",
    "Solar system consultations and professional installation quotes",
    "Warranty claims and after-sales support",
    "Payment issues and billing enquiries",
    "Wholesale and bulk order pricing"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `*New Inquiry from Chloemall*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Company:* ${formData.company}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/254702751701?text=${message}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#fff0ed] pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-black text-white py-24 overflow-hidden">
        <motion.div initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 0.2 }} transition={{ duration: 1.5 }} className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact <span className="text-[#ff4500]">Us</span></h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">We're here to help with orders, products, solar consultations, and more.</p>
            <div className="flex flex-wrap justify-center gap-4 text-lg text-[#ff6347]">
              <span className="bg-white/10 px-4 py-2 rounded-full">Hours: Mon–Sat, 8 AM–6 PM EAT</span>
              <span className="bg-white/10 px-4 py-2 rounded-full">Response Time: Within 24 Hours</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div key={index} variants={fadeInUp} whileHover={{ y: -10 }} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all text-center border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mx-auto mb-6 text-white`}>{info.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{info.title}</h3>
                {info.details.map((detail, i) => <p key={i} className="text-gray-600 text-sm leading-relaxed">{detail}</p>)}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What We Can Help With */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What We Can <span className="text-[#ff4500]">Help With</span></h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">For the fastest response, please include your Order Number (format: CM-XXXXXXXX) and a detailed description.</p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {helpTopics.map((topic, index) => (
              <motion.div key={index} variants={fadeInUp} className="flex items-start gap-4 p-6 bg-gradient-to-br from-[#fff0ed] to-white rounded-xl shadow-md hover:shadow-lg transition">
                <div className="flex-shrink-0 w-10 h-10 bg-[#ff4500]/10 rounded-lg flex items-center justify-center text-[#ff4500]">
                  {index === 0 && <Package size={20} />}{index === 1 && <RefreshCw size={20} />}{index === 2 && <HelpCircle size={20} />}{index === 3 && <Sun size={20} />}{index === 4 && <CheckCircle size={20} />}{index === 5 && <CreditCard size={20} />}{index === 6 && <Truck size={20} />}
                </div>
                <p className="text-gray-700 font-medium">{topic}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="py-20 bg-gradient-to-b from-[#fff0ed] to-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="bg-gradient-to-br from-white to-[#fff0ed] rounded-3xl shadow-2xl p-8 lg:p-12 border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-xl flex items-center justify-center"><MessageCircle size={28} className="text-white" /></div>
                <div><h2 className="text-3xl font-bold text-gray-900">Send us a Message</h2><p className="text-gray-600">We'll reply via WhatsApp within minutes.</p></div>
              </div>
              {submitted ? (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-12">
                  <CheckCircle size={80} className="text-green-500 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">WhatsApp opened with your message. Our team will respond shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label><div className="relative"><User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} /><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#ff4500] focus:ring-2 focus:ring-[#ff4500]/20 transition" placeholder="John Doe" /></div></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Email *</label><div className="relative"><Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} /><input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#ff4500] focus:ring-2 focus:ring-[#ff4500]/20 transition" placeholder="john@company.com" /></div></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label><div className="relative"><Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} /><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#ff4500] focus:ring-2 focus:ring-[#ff4500]/20 transition" placeholder="+254 702 751701" /></div></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-2">Company</label><div className="relative"><Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} /><input type="text" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#ff4500] focus:ring-2 focus:ring-[#ff4500]/20 transition" placeholder="Your Company" /></div></div>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Message *</label><textarea required rows="5" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#ff4500] focus:ring-2 focus:ring-[#ff4500]/20 transition" placeholder="Include your order number (CM-XXXXXXXX) and details..." /></div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center gap-2 shadow-lg"><MessageCircle size={20} /> Send via WhatsApp</motion.button>
                  <p className="text-xs text-center text-gray-500 mt-2">By submitting, you agree to our privacy policy and consent to being contacted.</p>
                </form>
              )}
            </motion.div>

            {/* Map & Quick Contact */}
            <motion.div initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="space-y-8">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden h-96">
                <iframe title="Chloemall Location - Karen Nairobi" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.806112048449!2d36.82128031532935!3d-1.283917999058305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d2b7f1c8b3%3A0x1b8a5e5b5c8b5a5!2sKaren%20Nairobi!5e0!3m2!1sen!2ske!4v1650000000000!5m2!1sen!2ske" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
              </div>
              <div className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Quick Contact</h3>
                <div className="space-y-4 mb-6">
                  <a href="tel:+254702751701" className="flex items-center gap-3 hover:text-orange-200 transition"><Phone size={20} /><span>+254 702 751701 (Phone / WhatsApp)</span></a>
                  <a href="tel:+254115973519" className="flex items-center gap-3 hover:text-orange-200 transition"><Phone size={20} /><span>254115973519</span></a>
                  <a href="mailto:chloemallc@gmail.com" className="flex items-center gap-3 hover:text-orange-200 transition"><Mail size={20} /><span>chloemallc@gmail.com</span></a>
                  <div className="flex items-start gap-3"><MapPin size={20} className="mt-1" /><span>Karen Nairobi, Tana house 3rd floor, Kenya</span></div>
                  <a href="https://www.chloemall.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-orange-200 transition"><Globe size={20} /><span>www.chloemall.com</span></a>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition"><Facebook size={20} /></a>
                  <a href="#" className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition"><Twitter size={20} /></a>
                  <a href="#" className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition"><Instagram size={20} /></a>
                  <a href="#" className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition"><Youtube size={20} /></a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked <span className="text-[#ff4500]">Questions</span></h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">Quick answers to common questions about our products and services.</p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { question: "How can I track my order?", answer: "Please include your order number (CM-XXXXXXXX) in any enquiry. You can track your order via our website or contact us." },
              { question: "What is your return policy?", answer: "We accept returns and exchanges within 7 days for defective items. Contact chloemallc@gmail.com with your order number." },
              { question: "Do you offer solar consultations?", answer: "Yes, we provide professional solar consultations and installation quotes. Reach out with your energy needs." },
              { question: "How do I file a warranty claim?", answer: "For warranty claims, please contact us with your order number and product details." },
              { question: "Can I get wholesale pricing?", answer: "Absolutely! We offer bulk order pricing for businesses. Enquire via our form or email chloemallc@gmail.com." },
              { question: "What payment methods do you accept?", answer: "We accept M-Pesa, bank transfers, and card payments." }
            ].map((faq, index) => (
              <motion.div key={index} variants={fadeInUp} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-3xl p-12 text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Still Have Questions?</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto">Our team is ready to assist you with any inquiries.</p>
            <a href="https://wa.me/254702751701" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#ff4500] rounded-xl font-semibold text-lg hover:bg-gray-100 transition transform hover:scale-105 shadow-2xl"><MessageCircle size={20} /> Chat on WhatsApp</a>
          </motion.div>
        </div>
      </section>

      <div className="text-center py-6 text-gray-500 border-t border-gray-200">Chloemall | Contact Us | Page 2</div>
    </div>
  );
};

export default Contact;