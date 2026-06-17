 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBasket } from "../context/BasketContext";
import { doc, setDoc, serverTimestamp, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Lock, X, Check, Copy } from "lucide-react";

// Helper to get discounted price (KES)
const getDiscountedPrice = (price, discount) => {
  return discount ? price - (price * discount) / 100 : price;
};

// Generate unique order ID
const generateOrderId = async () => {
  const prefix = "CHLOE-";
  let orderId;
  let isUnique = false;
  while (!isUnique) {
    const randomDigits = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    orderId = prefix + randomDigits;
    const ordersRef = collection(db, "Orders");
    const q = query(ordersRef, where("orderId", "==", orderId));
    const snapshot = await getDocs(q);
    if (snapshot.empty) isUnique = true;
  }
  return orderId;
};

// Sanitize form data
const sanitizeFormData = (data) => {
  return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value === undefined ? '' : value]));
};

// Terms & Conditions Modal Component
const TermsModal = ({ isOpen, onClose, onAccept }) => {
  if (!isOpen) return null;
  const handleAccept = () => {
    if (onAccept) onAccept();
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Terms & Conditions</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X size={24} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div><h3 className="text-lg font-semibold mb-2">01. Acceptance of Terms</h3><p className="text-gray-600">These Terms govern your use of www.chloemall.com and the purchase of products. By placing an order, you confirm you are at least 18 years of age.</p></div>
          <div><h3 className="text-lg font-semibold mb-2">02. Products & Pricing</h3><p className="text-gray-600">All prices are in <strong>Kenyan Shillings (KES)</strong> inclusive of applicable taxes. We reserve the right to change prices at any time.</p></div>
          <div><h3 className="text-lg font-semibold mb-2">03. Orders & Payment</h3><p className="text-gray-600">Your order is confirmed upon receiving an order confirmation email. Payment can be made via M-Pesa, bank transfer, or cash on delivery (where available). We do not store your payment details.</p></div>
          <div><h3 className="text-lg font-semibold mb-2">04. Delivery</h3><p className="text-gray-600">Delivery terms are governed by our Shipping Policy. Risk of loss passes to you upon delivery.</p></div>
          <div><h3 className="text-lg font-semibold mb-2">05. Returns & Refunds</h3><p className="text-gray-600">Our Returns Policy applies – eligible items may be returned within 7 days of delivery.</p></div>
          <div><h3 className="text-lg font-semibold mb-2">06. Governing Law</h3><p className="text-gray-600">These Terms are governed by the laws of Kenya.</p></div>
          <div className="border-t pt-4 text-sm text-gray-500">
            <p><strong>Legal Enquiries:</strong> chloemallc@gmail.com</p>
            <p><strong>General Enquiries:</strong> chloemallc@gmail.com</p>
            <p>Karen Nairobi, Tana house 3rd floor, Kenya</p>
            <p>Hours: Monday–Saturday, 8 AM – 6 PM EAT</p>
          </div>
        </div>
        <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Decline</button>
          <button onClick={handleAccept} className="px-6 py-2 bg-[#ff4500] text-white rounded-lg hover:bg-[#e03e00]">Accept & Close</button>
        </div>
      </div>
    </div>
  );
};

const Checkout = () => {
  const { basket, clearBasket } = useBasket();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);

  const total = basket.totalPrice || 0;
  const vat = total - total / 1.16;
  const subtotal = total - vat;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleAcceptTerms = () => { setTermsAccepted(true); setShowTermsModal(false); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!termsAccepted) {
      setError("You must accept the Terms & Conditions to proceed.");
      return;
    }
    if (basket.items.length === 0) {
      setError("Your basket is empty. Please add items before checkout.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const newOrderId = await generateOrderId();
      const sanitizedFormData = sanitizeFormData(formData);
      
      // Prepare items with discounted prices
      const items = basket.items.map(item => {
        const discountedPrice = getDiscountedPrice(item.price, item.discount);
        return {
          id: item.id || '',
          title: item.title || item.name || 'Unnamed Product',
          price: typeof item.price === 'number' ? item.price : 0,
          discount: typeof item.discount === 'number' ? item.discount : 0,
          quantity: typeof item.quantity === 'number' ? item.quantity : 1,
          image: item.image || null,
          discountedPrice: discountedPrice,
          totalItemPrice: discountedPrice * (item.quantity || 1),
        };
      });

      const orderData = {
        orderId: newOrderId,
        ...sanitizedFormData,
        items: items,
        subtotal: subtotal,
        vat: vat,
        totalPrice: total,
        totalItems: basket.totalItems || 0,
        paymentMethod: "M-Pesa / Bank Transfer / Cash on Delivery",
        paymentStatus: "pending",
        orderStatus: "pending",
        createdAt: serverTimestamp(),
      };

      // Save to Firestore
      await setDoc(doc(db, "Orders", newOrderId), orderData);
      
      // Clear basket
      clearBasket();
      
      // Show success state
      setOrderPlaced({ orderId: newOrderId, success: true });
    } catch (err) {
      console.error("Order placement error:", err);
      setError("Failed to place order. Please try again or contact support at chloemallc@gmail.com");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (orderPlaced?.orderId) {
      navigator.clipboard.writeText(orderPlaced.orderId);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  // Empty basket state
  if (basket.items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center p-6 sm:p-8 max-w-md">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Your basket is empty</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-8">Add some products to your basket before checkout.</p>
          <button onClick={() => navigate("/products")} className="bg-[#ff4500] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#e03e00] transition shadow-lg">Shop Products</button>
        </div>
      </div>
    );
  }

  // Order placed success screen
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-12 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Check size={40} className="text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for shopping with Chloemall. We will contact you shortly to confirm payment and delivery.
          </p>
          <div className="bg-gray-50 p-4 rounded-xl mb-6 flex items-center justify-between gap-4">
            <div className="text-left">
              <p className="text-xs text-gray-500">Your order ID:</p>
              <p className="text-lg font-mono font-bold text-[#ff4500]">{orderPlaced.orderId}</p>
            </div>
            <button onClick={handleCopy} className="p-2 bg-[#fff0ed] hover:bg-[#ffe6e0] rounded-lg">
              {copySuccess ? <Check size={20} className="text-green-600" /> : <Copy size={20} className="text-[#ff4500]" />}
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate("/products")} className="bg-[#ff4500] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#e03e00]">Shop More</button>
            <button onClick={() => navigate("/")} className="bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900">Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  // Main checkout form
  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-800 mb-6 sm:mb-8 tracking-tight">Secure Checkout</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left column – Delivery details */}
          <div className="lg:w-3/5">
            <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl font-semibold mb-6">Delivery details</h2>
              {error && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Full name *</label>
                    <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ff4500] focus:border-transparent text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ff4500] focus:border-transparent text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ff4500] text-sm" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Delivery address *</label>
                  <textarea name="address" required rows="3" value={formData.address} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ff4500] text-sm" placeholder="Street, building, apartment number" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">City *</label>
                    <input type="text" name="city" required value={formData.city} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ff4500] text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Additional notes</label>
                    <input type="text" name="notes" value={formData.notes} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#ff4500] text-sm" placeholder="e.g. gate code" />
                  </div>
                </div>

                {/* Terms and Conditions Checkbox */}
                <div className="mt-4 flex items-start gap-2">
                  <input type="checkbox" id="terms" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="mt-1 w-4 h-4 text-[#ff4500] border-gray-300 rounded focus:ring-[#ff4500]" />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    I have read and agree to the{" "}
                    <button type="button" onClick={() => setShowTermsModal(true)} className="text-[#ff4500] underline hover:text-[#e03e00]">
                      Terms & Conditions
                    </button>.
                  </label>
                </div>

                {/* Payment note */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600 flex items-center gap-2 flex-wrap">
                    <Lock size={16} className="text-green-600" /> We accept M-Pesa, bank transfer, and cash on delivery (where available).
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading || !termsAccepted}
                  className="w-full bg-[#ff4500] text-white py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-lg hover:bg-[#e03e00] transition disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  {loading ? "Placing order..." : "Place Order"}
                </button>
              </form>
            </div>
          </div>

          {/* Right column – Order summary */}
          <div className="lg:w-2/5">
            <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6 md:p-8 sticky top-28">
              <h2 className="text-lg sm:text-xl font-semibold mb-6">Your order</h2>
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                {basket.items.map((item) => {
                  const discountedPrice = getDiscountedPrice(item.price, item.discount);
                  return (
                    <div key={item.id} className="flex gap-3 sm:gap-4">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">📦</div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm sm:text-base text-gray-800">{item.title || item.name}</h4>
                        <p className="text-xs sm:text-sm text-gray-500">Qty: {item.quantity}</p>
                        <div className="flex items-center gap-2">
                          {item.discount > 0 && <span className="text-xs text-gray-400 line-through">KES {item.price.toLocaleString()}</span>}
                          <span className="text-xs sm:text-sm font-semibold text-[#ff4500]">KES {discountedPrice.toLocaleString()} each</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>Subtotal (KES)</span>
                  <span>KES {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>VAT (16% included)</span>
                  <span>KES {vat.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-sm sm:text-lg pt-2 border-t border-gray-200">
                  <span>Total (KES)</span>
                  <span>KES {total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      <TermsModal isOpen={showTermsModal} onClose={() => setShowTermsModal(false)} onAccept={handleAcceptTerms} />
    </div>
  );
};

export default Checkout;