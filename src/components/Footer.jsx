 import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram,
  Youtube, ChevronUp, Send, Heart, Shield, Truck, FileText, RefreshCw, CreditCard
} from "lucide-react";

const Footer = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <>
      {/* Back to Top Button */}
      {showTopBtn && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-full shadow-lg hover:from-red-700 hover:to-orange-600 transition-all hover:scale-110"
        >
          <ChevronUp size={24} />
        </motion.button>
      )}

      <footer className="bg-black text-gray-300 pt-16 pb-8 relative overflow-hidden">
        {/* Animated background blobs - subtle dark accents */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gray-900 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12"
          >
            {/* Company Info */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <span className="text-2xl font-bold block text-white">Chloemall</span>
              <p className="text-gray-400 leading-relaxed">
                Your trusted source for the latest phones, laptops, TVs, and solar solutions in Kenya. Quality products, expert advice, and reliable after-sales support.
              </p>
              <div className="flex gap-4 pt-2">
                <motion.a whileHover={{ y: -3 }} href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                  <Facebook size={20} className="text-gray-400" />
                </motion.a>
                <motion.a whileHover={{ y: -3 }} href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                  <Twitter size={20} className="text-gray-400" />
                </motion.a>
                <motion.a whileHover={{ y: -3 }} href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                  <Instagram size={20} className="text-gray-400" />
                </motion.a>
                <motion.a whileHover={{ y: -3 }} href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                  <Youtube size={20} className="text-gray-400" />
                </motion.a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold relative inline-block text-white">
                Quick Links
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-red-500 to-orange-400 rounded-full"></span>
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "Products", path: "/products" },
                  { name: "Offers", path: "/offers" },
                  { name: "Blog", path: "/blog" },
                  { name: "Contact", path: "/contact" }
                ].map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-400 hover:text-white transition flex items-center gap-2 group">
                      <span className="w-1 h-1 bg-red-500 rounded-full group-hover:w-2 transition-all"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold relative inline-block text-white">
                Contact Us
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-red-500 to-orange-400 rounded-full"></span>
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-red-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-400 break-words">Karen Nairobi, Tana house 3rd floor</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-red-400 flex-shrink-0" />
                  <a href="tel:+254702751701" className="text-gray-400 hover:text-white transition">+254 702 751701</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-red-400 flex-shrink-0" />
                  <a href="tel:+254115973519" className="text-gray-400 hover:text-white transition">254115973519</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="text-red-400 flex-shrink-0" />
                  <a href="mailto:chloemallc@gmail.com" className="text-gray-400 hover:text-white transition break-all">chloemallc@gmail.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={20} className="text-red-400 flex-shrink-0" />
                  <span className="text-gray-400">Mon-Fri: 8am-6pm, Sat: 9am-2pm</span>
                </li>
              </ul>
            </motion.div>

            {/* Legal Policies */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold relative inline-block text-white">
                Legal
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-red-500 to-orange-400 rounded-full"></span>
              </h3>
              <ul className="space-y-3">
                <li><Link to="/privacy" className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><Shield size={16} className="text-red-400" /> Privacy Policy</Link></li>
                <li><Link to="/returns" className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><RefreshCw size={16} className="text-red-400" /> Returns Policy</Link></li>
                <li><Link to="/shipping" className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><Truck size={16} className="text-red-400" /> Shipping Policy</Link></li>
                <li><Link to="/terms" className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><FileText size={16} className="text-red-400" /> Terms & Conditions</Link></li>
              </ul>
            </motion.div>

            {/* Newsletter & Payment Methods */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="text-xl font-bold relative inline-block text-white">
                Newsletter
                <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-red-500 to-orange-400 rounded-full"></span>
              </h3>
              <p className="text-gray-400">Subscribe for updates on new products and special offers.</p>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <div className="relative">
                  <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 pr-12 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm" />
                  <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-gradient-to-r from-red-600 to-orange-500 rounded-lg hover:from-red-700 hover:to-orange-600 transition"><Send size={16} className="text-white" /></button>
                </div>
                {subscribed && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-green-400 text-sm">Thank you for subscribing!</motion.p>}
              </form>

              <div className="pt-4">
                <h4 className="text-lg font-semibold mb-3 flex items-center gap-2 text-white"><CreditCard size={18} className="text-red-400" /> We Accept</h4>
                <div className="flex flex-wrap gap-3 items-center">
                  <div className="h-8 w-12 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-gray-400">Visa</div>
                  <div className="h-8 w-12 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-gray-400">MC</div>
                  <div className="h-8 w-12 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-gray-400">M-Pesa</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-1 text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-400"><Shield size={14} className="text-red-400" /><span>Secure</span></div>
                <div className="flex items-center gap-1 text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-400"><Truck size={14} className="text-red-400" /><span>Delivery</span></div>
                <div className="flex items-center gap-1 text-xs bg-gray-800 px-3 py-1 rounded-full text-gray-400"><Heart size={14} className="text-red-400" /><span>Support</span></div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-500 text-sm">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p>&copy; {new Date().getFullYear()} Chloemall. All rights reserved.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
                <Link to="/returns" className="hover:text-white transition">Returns Policy</Link>
                <Link to="/shipping" className="hover:text-white transition">Shipping Policy</Link>
                <Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </>
  );
};

export default Footer;