 import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Menu as MenuIcon,
  X as CloseIcon,
  Phone as PhoneIcon,
  Mail as MailIcon,
  Home as HomeIcon,
  Package as PackageIcon,
  Tag as TagIcon,
  MessageSquare as MessageIcon,
  ShoppingCart as CartIcon,
  FileText,
  Shield,
  Truck,
  RefreshCw,
  ChevronDown
} from "lucide-react";
import { useBasket } from "../context/BasketContext";

const Navbar = React.forwardRef((props, ref) => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [legalDropdownOpen, setLegalDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { basket } = useBasket();

  const contactInfo = [
    { type: "phone", value: "+254 702 751701" },
    { type: "email", value: "chloemallc@gmail.com" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menu) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [menu]);

  const toggleMenu = () => setMenu(!menu);
  const closeMenu = () => setMenu(false);

  const handleNavigation = (path) => {
    navigate(path);
    closeMenu();
    setLegalDropdownOpen(false);
  };

  const mainNavItems = [
    { name: "Home", path: "/", icon: <HomeIcon size={18} /> },
    { name: "Products", path: "/products", icon: <PackageIcon size={18} /> },
    { name: "Offers", path: "/offers", icon: <TagIcon size={18} /> },
    { name: "Blog", path: "/blog", icon: <MessageIcon size={18} /> },
    { name: "Contact", path: "/contact", icon: <PhoneIcon size={18} /> },
  ];

  const legalItems = [
    { name: "Privacy Policy", path: "/privacy", icon: <Shield size={18} /> },
    { name: "Returns Policy", path: "/returns", icon: <RefreshCw size={18} /> },
    { name: "Shipping Policy", path: "/shipping", icon: <Truck size={18} /> },
    { name: "Terms & Conditions", path: "/terms", icon: <FileText size={18} /> },
  ];

  const allNavItemsForMobile = [
    ...mainNavItems,
    ...legalItems,
  ];

  return (
    <div ref={ref} className="fixed w-full z-50">
      {/* Top Contact Bar - Orangered gradient */}
      <div className="bg-gradient-to-r from-red-700 to-red-600 p-2 text-white text-sm font-medium flex justify-center lg:justify-between lg:px-12 items-center">
        <span className="hidden lg:flex items-center gap-2 text-xs">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          Karen Nairobi, Tana house 3rd floor
        </span>
        <span className="hidden lg:flex items-center gap-8">
          {contactInfo.map((info, idx) => (
            <div key={idx} className="flex items-center gap-2 hover:text-red-200 transition-colors">
              {info.type === "phone" ? (
                <PhoneIcon size={16} className="text-red-300" />
              ) : (
                <MailIcon size={16} className="text-red-300" />
              )}
              <span className="text-xs">{info.value}</span>
            </div>
          ))}
        </span>
        <div className="lg:hidden flex items-center gap-2">
          <PhoneIcon size={16} className="text-red-300" />
          <span className="text-xs">+254 702 751701</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${scrolled ? 'py-0 shadow-xl' : 'py-0'}`}>
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between h-20 sm:h-24">
          {/* Logo - Larger size without increasing navbar height */}
          <div 
            className="flex items-center h-full cursor-pointer group"
            onClick={() => handleNavigation("/")}
          >
            <img
              src="https://firebasestorage.googleapis.com/v0/b/chloemall-dfe4d.firebasestorage.app/o/ChatGPT%20Image%20Apr%2010%2C%202026%2C%2012_12_33%20PM.png?alt=media&token=61e21f8c-fbec-41d3-8f93-729bf1687870"
              alt="Chloemall Logo"
              className="h-full w-auto max-w-[400px] sm:max-w-[500px] object-contain"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-1 h-full">
            {mainNavItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.path)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:text-red-600 hover:bg-red-50 transition-all duration-200 group whitespace-nowrap"
              >
                <span className="text-red-500 group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="font-medium text-sm">{item.name}</span>
              </button>
            ))}

            {/* Legal Dropdown */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setLegalDropdownOpen(true)}
              onMouseLeave={() => setLegalDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:text-red-600 hover:bg-red-50 transition-all duration-200 group whitespace-nowrap"
              >
                <span className="text-red-500 group-hover:scale-110 transition-transform">
                  <FileText size={18} />
                </span>
                <span className="font-medium text-sm">Legal</span>
                <ChevronDown size={16} className={`transition-transform ${legalDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {legalDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                  {legalItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleNavigation(item.path)}
                      className="flex items-center gap-3 w-full px-4 py-3 text-left text-gray-700 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                    >
                      <span className="text-red-500">{item.icon}</span>
                      <span className="font-medium text-sm">{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={() => handleNavigation("/basket")}
              className="ml-4 px-6 py-2 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-lg font-semibold hover:from-red-700 hover:to-orange-600 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2 whitespace-nowrap"
            >
              <CartIcon size={18} />
              Basket ({basket.totalItems})
            </button>
          </nav>

          {/* Mobile: Basket + Hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => handleNavigation("/basket")}
              className="relative p-2 text-red-600 hover:text-red-800 transition-colors"
              aria-label="Basket"
            >
              <CartIcon size={24} />
              {basket.totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {basket.totalItems}
                </span>
              )}
            </button>

            <button
              onClick={toggleMenu}
              className="p-2 text-red-600 hover:text-red-800 transition-colors"
              aria-label="Menu"
            >
              {menu ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Slide-out */}
      <div
        className={`lg:hidden fixed inset-y-0 right-0 w-64 bg-white shadow-2xl transform transition-transform duration-300 z-40 overflow-y-auto ${
          menu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center h-16">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/chloemall-dfe4d.firebasestorage.app/o/ChatGPT%20Image%20Apr%2010%2C%202026%2C%2012_12_33%20PM.png?alt=media&token=61e21f8c-fbec-41d3-8f93-729bf1687870"
                alt="Chloemall Logo"
                className="h-full w-auto max-w-[240px] object-contain"
              />
            </div>
            <CloseIcon 
              size={20} 
              className="text-gray-500 cursor-pointer" 
              onClick={closeMenu}
            />
          </div>
          <div className="space-y-2">
            {allNavItemsForMobile.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.path)}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
              >
                <span className="text-red-500">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {menu && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={closeMenu}
        ></div>
      )}
    </div>
  );
});

export default Navbar;