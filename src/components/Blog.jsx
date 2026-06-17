 import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Search, Tag, X } from "lucide-react";

const blogPosts = [
  {
    id: 1, title: "Top 5 Smartphones to Watch in 2026",
    excerpt: "Foldables, AI cameras, and battery breakthroughs – the future of mobile is here.",
    content: "The smartphone market in 2026 is more exciting than ever...",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    category: "Phones", author: "Alex Mwangi", date: new Date(2026, 1, 15), readTime: "6 min read", featured: true
  },
  {
    id: 2, title: "The Ultimate Laptop Buyer's Guide (2026 Edition)",
    excerpt: "From ARM chips to modular designs – everything you need to know before buying.",
    content: "Laptops have evolved rapidly...",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    category: "Laptops", author: "Sarah Kimani", date: new Date(2026, 2, 10), readTime: "8 min read", featured: false
  },
  {
    id: 3, title: "Best 4K & 8K TVs Under KES 200,000",
    excerpt: "Cinema‑grade picture quality without breaking the bank – our top picks for 2026.",
    content: "With Mini‑LED and OLED prices dropping...",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80",
    category: "TVs", author: "James Otieno", date: new Date(2026, 0, 22), readTime: "5 min read", featured: false
  },
  {
    id: 4, title: "Solar Panels for Home: 2026 Guide",
    excerpt: "Cut your electricity bill and go green with the latest solar technology.",
    content: "Solar efficiency has never been higher...",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    category: "Solar", author: "Grace Wanjiku", date: new Date(2026, 3, 5), readTime: "7 min read", featured: false
  },
  {
    id: 5, title: "Gaming Laptops vs Desktops in 2026",
    excerpt: "Portability or power? We help you decide which platform suits you best.",
    content: "With cloud gaming and powerful mobile GPUs...",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
    category: "Laptops", author: "Brian Odhiambo", date: new Date(2026, 1, 28), readTime: "6 min read", featured: false
  },
  {
    id: 6, title: "How to Maintain Your Solar System",
    excerpt: "Simple tips to keep your panels performing at peak efficiency for years.",
    content: "Regular maintenance can extend the life of your solar investment...",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80",
    category: "Solar", author: "Grace Wanjiku", date: new Date(2026, 4, 12), readTime: "5 min read", featured: false
  }
];

const Blog = () => {
  const [posts] = useState(blogPosts);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPost, setSelectedPost] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const categories = ["all", ...new Set(posts.map(post => post.category).filter(Boolean))];
  const filtered = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "all" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  const featuredPost = posts.find(p => p.featured);

  const openPostModal = (post) => { setSelectedPost(post); setModalOpen(true); document.body.style.overflow = 'hidden'; };
  const closePostModal = () => { setModalOpen(false); setSelectedPost(null); document.body.style.overflow = 'unset'; };

  const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
  const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#fff0ed] pt-24">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-black text-white py-24 overflow-hidden">
        <motion.div initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 0.2 }} transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Chloemall <span className="text-[#ff4500]">Blog</span></h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Insights, reviews, and guides on the latest phones, laptops, TVs, and solar solutions.
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input type="text" placeholder="Search articles..." value={search} onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#ff4500]" />
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl cursor-pointer hover:shadow-3xl transition-shadow" onClick={() => openPostModal(featuredPost)}>
              <div className="lg:flex">
                <div className="lg:w-2/3 relative">
                  <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-64 lg:h-full object-cover" />
                  <div className="absolute top-4 left-4"><span className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] text-white px-4 py-2 rounded-full text-sm font-semibold">Featured</span></div>
                </div>
                <div className="lg:w-1/3 p-8 lg:p-12">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="flex items-center gap-1 text-gray-500 text-sm"><Calendar size={14} /> {featuredPost.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className="flex items-center gap-1 text-gray-500 text-sm"><Clock size={14} /> {featuredPost.readTime}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{featuredPost.title}</h2>
                  <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-full flex items-center justify-center"><span className="text-white font-bold">{featuredPost.author[0]}</span></div>
                    <div><p className="font-semibold text-gray-900">{featuredPost.author}</p><p className="text-sm text-gray-500">{featuredPost.category}</p></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Category Filters */}
      <section className="py-10">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button key={category} variants={fadeInUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category ? 'bg-gradient-to-r from-[#ff4500] to-[#ff6347] text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-gray-50 shadow'}`}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
                {category !== "all" && <span className="ml-2 text-sm opacity-75">({posts.filter(p => p.category === category).length})</span>}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          {filtered.length === 0 ? (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-gray-500 text-lg">No blog posts found.</motion.p>
          ) : (
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {filtered.map((post) => (
                <motion.article key={post.id} variants={fadeInUp} whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 cursor-pointer" onClick={() => openPostModal(post)}>
                  <div className="relative h-48 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4"><span className="bg-white/90 backdrop-blur-sm text-[#ff4500] px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"><Tag size={12} /> {post.category}</span></div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {post.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 mb-6 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-full flex items-center justify-center"><span className="text-white text-xs font-bold">{post.author.split(' ').map(n => n[0]).join('')}</span></div>
                      <span className="text-sm text-gray-700">{post.author}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-3xl p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto">Subscribe to our newsletter for the latest deals and tech news.</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input type="email" placeholder="Your email address" className="flex-1 px-6 py-3 rounded-xl bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white" />
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="px-8 py-3 bg-white text-[#ff4500] rounded-xl font-semibold hover:bg-gray-100 transition">Subscribe</motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && selectedPost && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-900/75 transition-opacity" onClick={closePostModal}></div>
            <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <div className="absolute top-0 right-0 pt-4 pr-4 z-10">
                <button onClick={closePostModal} className="bg-white rounded-md p-2 text-gray-400 hover:text-gray-500"><X size={24} /></button>
              </div>
              {selectedPost.image && <div className="w-full h-64 sm:h-80 relative"><img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" /></div>}
              <div className="px-6 py-8 sm:p-10">
                <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {selectedPost.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {selectedPost.readTime}</span>
                  <span className="flex items-center gap-1 bg-[#fff0ed] text-[#ff4500] px-3 py-1 rounded-full"><Tag size={12} /> {selectedPost.category}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{selectedPost.title}</h2>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#ff4500] to-[#ff6347] rounded-full flex items-center justify-center"><span className="text-white font-bold">{selectedPost.author.split(' ').map(n => n[0]).join('')}</span></div>
                  <div><p className="font-semibold text-gray-900">{selectedPost.author}</p><p className="text-sm text-gray-500">Author</p></div>
                </div>
                <div className="prose prose-lg max-w-none text-gray-700">
                  <div dangerouslySetInnerHTML={{ __html: selectedPost.content.replace(/\n/g, '<br />') }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;