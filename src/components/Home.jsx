 import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { db } from "../firebase";
import { useBasket } from "../context/BasketContext";
import {
  ArrowRight, ShoppingCart, Eye, Percent, Flame, Zap,
  Clock, Truck, Wrench, ChevronLeft, ChevronRight, Shield, Sun
} from "lucide-react";

const marketingImage = "https://static0.makeuseofimages.com/wordpress/wp-content/uploads/2024/08/an-android-tv-with-a-hand-holding-a-remote-control.jpg";

const Home = () => {
  const slideImages = [
    "https://png.pngtree.com/thumb_back/fh260/background/20230717/pngtree-realistic-mobile-phone-screen-mockup-a-3d-rendered-smartphone-product-template-image_3897635.jpg",
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    'https://cdn.mos.cms.futurecdn.net/kS2FHsdcDbVQXnw4aCXZfU.jpg',
  ];

  const [slides] = useState(
    slideImages.map((img, idx) => ({
      image: img,
      title: idx === 0 ? "Latest Smartphones & Tablets" :
             idx === 1 ? "High-Performance Laptops" :
             "Android TVs for Home & Business",
      subtitle: idx === 0 ? "Flagship phones, unbeatable prices" :
                idx === 1 ? "From ultrabooks to gaming rigs" :
                "Enjoy the latest flat-screen Android TVs"
    }))
  );

  const [products, setProducts] = useState([]);
  const [offers, setOffers] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const offersRowRef = useRef(null);
  const blogRowRef = useRef(null);
  const navigate = useNavigate();
  const { addToBasket } = useBasket();

  // Updated blog images and content (no solar)
  const blogImages = [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=800&q=80", // Tablet
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80", // Gaming
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" // Smart home
  ];

  const blogTitles = [
    "Top 5 Smartphones to Watch in 2026",
    "The Ultimate Laptop Buyer's Guide",
    "Best 4K & 8K TVs Under KES 200,000",
    "Best Tablets for Work & Entertainment",
    "Gaming Laptops vs Desktops",
    "Must-Have Smart Home Gadgets"
  ];

  const blogExcerpts = [
    "Foldables, AI cameras, and battery breakthroughs – the future of mobile is here.",
    "From ARM chips to modular designs – everything you need to know before buying.",
    "Cinema‑grade picture quality without breaking the bank – our top picks.",
    "Lightweight, powerful, and versatile – find the perfect tablet for your needs.",
    "Portability or power? We help you decide which platform suits you best.",
    "Upgrade your home with the latest smart devices for convenience and efficiency."
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [slides.length]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const productsQuery = query(collection(db, "products"), limit(8));
        const productsSnapshot = await getDocs(productsQuery);
        const productsList = productsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(productsList);

        const offersQuery = query(collection(db, "products"), limit(50));
        const offersSnapshot = await getDocs(offersQuery);
        const allProducts = offersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        const discounted = allProducts
          .filter(p => parseFloat(p.discount) >= 1)
          .sort((a, b) => (parseFloat(b.discount) || 0) - (parseFloat(a.discount) || 0));

        const nonDiscounted = allProducts
          .filter(p => parseFloat(p.discount) < 1)
          .sort((a, b) => (a.title || '').localeCompare(b.title || ''));

        let offersList = [...discounted];
        if (offersList.length < 10) {
          const needed = 10 - offersList.length;
          const existingIds = new Set(offersList.map(p => p.id));
          const filler = nonDiscounted.filter(p => !existingIds.has(p.id)).slice(0, needed);
          offersList = [...offersList, ...filler];
        }
        setOffers(offersList);

        setBlogs(blogImages.map((img, idx) => ({
          id: `blog-${idx}`,
          title: blogTitles[idx],
          excerpt: blogExcerpts[idx],
          image: img,
          date: new Date(2026, idx, 10).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          author: "Chloemall Team"
        })));
      } catch (error) {
        console.error("Error fetching home data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const scrollOffers = (direction) => {
    if (offersRowRef.current) {
      const scrollAmount = 300;
      const newPosition = direction === 'right'
        ? offersRowRef.current.scrollLeft + scrollAmount
        : offersRowRef.current.scrollLeft - scrollAmount;
      offersRowRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
    }
  };

  const scrollBlogs = (direction) => {
    if (blogRowRef.current) {
      const scrollAmount = 300;
      const newPosition = direction === 'right'
        ? blogRowRef.current.scrollLeft + scrollAmount
        : blogRowRef.current.scrollLeft - scrollAmount;
      blogRowRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
    }
  };

  const calculateDiscountedPrice = (price, discount) => {
    const numericDiscount = parseFloat(discount) || 0;
    return price - (price * numericDiscount) / 100;
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#ff4500]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#fff0ed] pt-24 overflow-hidden">
      {/* Hero Slides */}
      <section className="relative h-[80vh] min-h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={index === currentSlide ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute inset-0 flex items-center justify-center text-center"
            >
              <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto drop-shadow-md">
                  {slide.subtitle}
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff4500] to-[#ff6347] text-white rounded-xl font-semibold text-lg hover:from-[#e03e00] hover:to-[#ff4500] transition-all transform hover:-translate-y-1 shadow-2xl"
                >
                  Shop Now <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ))}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Offers Row */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex justify-between items-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Special <span className="text-[#ff4500]">Offers</span>
            </h2>
            <div className="hidden md:flex gap-2">
              <button onClick={() => scrollOffers('left')} className="p-2 bg-[#fff0ed] rounded-full shadow hover:bg-[#ffe6e0] transition">
                <ChevronLeft size={24} className="text-[#ff4500]" />
              </button>
              <button onClick={() => scrollOffers('right')} className="p-2 bg-[#fff0ed] rounded-full shadow hover:bg-[#ffe6e0] transition">
                <ChevronRight size={24} className="text-[#ff4500]" />
              </button>
            </div>
          </motion.div>

          <div className="relative">
            <div className="md:hidden text-center mb-3 text-sm text-gray-500">← Swipe to see more offers →</div>
            <motion.div
              ref={offersRowRef}
              className="flex overflow-x-auto pb-4 space-x-6 scrollbar-hide"
              style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {offers.map((product) => {
                const discount = parseFloat(product.discount) || 0;
                const discountedPrice = discount >= 1 ? calculateDiscountedPrice(product.price, discount) : product.price;
                const hasDiscount = discount >= 1;
                return (
                  <motion.div
                    key={product.id}
                    variants={fadeInUp}
                    whileHover={{ y: -10 }}
                    className="flex-shrink-0 w-64 bg-gradient-to-br from-white to-[#fff0ed] rounded-xl shadow-lg overflow-hidden border border-gray-100"
                  >
                    <div className="relative h-40 overflow-hidden group">
                      <img
                        src={product.images?.[0] || product.image || 'https://via.placeholder.com/300'}
                        alt={product.title}
                        className="w-full h-full object-contain bg-gray-50"
                      />
                      {hasDiscount && discount >= 50 && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                          <Flame size={12} /> MEGA SALE
                        </div>
                      )}
                      {hasDiscount && discount < 50 && (
                        <div className="absolute top-2 left-2 bg-[#ff4500] text-white text-xs font-bold px-2 py-1 rounded">
                          {discount}% OFF
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <button onClick={() => navigate(`/product/${product.id}`)} className="p-2 bg-white rounded-full shadow-lg mr-2">
                          <Eye size={18} className="text-[#ff4500]" />
                        </button>
                        <button onClick={() => addToBasket(product, 1)} className="p-2 bg-[#ff4500] rounded-full shadow-lg">
                          <ShoppingCart size={18} className="text-white" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{product.title}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        {hasDiscount ? (
                          <>
                            <span className="text-gray-400 line-through text-sm">
                              KES {product.price?.toLocaleString()}
                            </span>
                            <span className="text-[#ff4500] font-bold">
                              KES {discountedPrice.toLocaleString()}
                            </span>
                          </>
                        ) : (
                          <span className="text-[#ff4500] font-bold">
                            KES {product.price?.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        {hasDiscount ? (
                          <>
                            <span className="flex items-center gap-1"><Percent size={14} /> {discount}% OFF</span>
                            <span className="flex items-center gap-1"><Clock size={14} /> Limited</span>
                          </>
                        ) : (
                          <span className="flex items-center gap-1"><Truck size={14} /> In Stock</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
            {offers.length === 0 && <p className="text-center text-gray-500 py-8">No products available.</p>}
          </div>
        </div>
      </section>

      {/* Marketing Card - Updated to remove solar */}
      <div className="container mx-auto px-6 my-12">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                Premium Electronics
              </h2>
              <p className="text-gray-600 text-sm md:text-base lg:text-lg mb-6 leading-relaxed">
                Discover the latest smartphones, laptops, and 4K TVs. Backed by expert advice and reliable after‑sales support.
              </p>
              <Link to="/products" className="self-start inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-[#ff4500] text-white rounded-lg font-semibold hover:bg-[#e03e00] transition text-sm md:text-base">
                Shop Now <ArrowRight size={18} />
              </Link>
            </div>
            <div className="h-64 md:h-full">
              <img src={marketingImage} alt="Electronics showcase" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Popular Products Row */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex justify-between items-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Popular <span className="text-[#ff4500]">Products</span>
            </h2>
            <Link to="/products" className="text-[#ff4500] hover:text-[#e03e00] font-semibold flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100 overflow-hidden"
              >
                <div className="relative h-40 overflow-hidden group">
                  <img
                    src={product.images?.[0] || product.image || 'https://via.placeholder.com/300'}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  {parseFloat(product.discount) > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {product.discount}% OFF
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button onClick={() => navigate(`/product/${product.id}`)} className="p-2 bg-white rounded-full shadow-lg mr-2">
                      <Eye size={18} className="text-[#ff4500]" />
                    </button>
                    <button onClick={() => addToBasket(product, 1)} className="p-2 bg-[#ff4500] rounded-full shadow-lg">
                      <ShoppingCart size={18} className="text-white" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{product.title}</h3>
                  <p className="text-[#ff4500] font-bold mb-2">
                    KES {product.discount > 0
                      ? calculateDiscountedPrice(product.price, product.discount).toLocaleString()
                      : product.price?.toLocaleString()}
                  </p>
                  <button onClick={() => navigate(`/product/${product.id}`)} className="w-full mt-2 py-2 border border-[#ff4500] text-[#ff4500] rounded-lg hover:bg-[#fff0ed] transition text-sm">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Explanation */}
      <section className="py-16 bg-gradient-to-b from-[#fff0ed] to-white">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
          >
            Why Choose <span className="text-[#ff4500]">Chloemall</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: "24/7 Customer Support", desc: "Round‑the‑clock assistance via phone and WhatsApp." },
              { icon: Truck, title: "Fast Delivery", desc: "Delivery fees depend on item size and location – we quote upfront." },
              { icon: Shield, title: "Quality Guarantee", desc: "Genuine products with manufacturer warranties." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#ff4500] to-[#ff6347] rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon size={40} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scrollable Blog Row */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex justify-between items-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Latest from <span className="text-[#ff4500]">Blog</span>
            </h2>
            <div className="hidden md:flex gap-2">
              <button onClick={() => scrollBlogs('left')} className="p-2 bg-[#fff0ed] rounded-full shadow hover:bg-[#ffe6e0]">
                <ChevronLeft size={24} className="text-[#ff4500]" />
              </button>
              <button onClick={() => scrollBlogs('right')} className="p-2 bg-[#fff0ed] rounded-full shadow hover:bg-[#ffe6e0]">
                <ChevronRight size={24} className="text-[#ff4500]" />
              </button>
            </div>
          </motion.div>

          <div className="relative">
            <div className="md:hidden text-center mb-3 text-sm text-gray-500">← Swipe to see more articles →</div>
            <motion.div
              ref={blogRowRef}
              className="flex overflow-x-auto pb-4 space-x-6 scrollbar-hide"
              style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {blogs.map((blog) => (
                <motion.div
                  key={blog.id}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                  className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
                >
                  <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
                  <div className="p-5">
                    <p className="text-sm text-[#ff4500] mb-2">{blog.date}</p>
                    <h3 className="text-lg font-bold mb-2 line-clamp-2">{blog.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{blog.excerpt}</p>
                    <Link to="/blog" className="inline-flex items-center gap-2 text-[#ff4500] font-semibold hover:gap-3 transition-all">
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA - Updated to remove solar */}
      <section className="py-16 bg-gradient-to-r from-[#ff4500] to-[#ff6347] text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl font-bold mb-4">
            Ready to Upgrade?
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today for expert advice and the best deals on electronics.
          </motion.p>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="px-8 py-3 bg-white text-[#ff4500] rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105">
              Get a Quote
            </Link>
            <a href="tel:+254702751701" className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition transform hover:scale-105">
              Call +254 702 751701
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;