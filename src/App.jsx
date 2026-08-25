import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Phone, Mail, MapPin, ShoppingCart, Star, Award, Users, Heart } from "lucide-react";
import axios from "axios";

// Assets (make sure these files exist in src/assets)
import logoGM from "./assets/LOGO_GM.png";
import fullGM from "./assets/full_gm.png";
import CH_MASALA200 from "./assets/CH_MASALA200.png";
import CH_MASALA500 from "./assets/CH_MASALA500.png";
import MASALA500 from "./assets/MASALA500.png";
import MASALA200 from "./assets/MASALA200.png";
import dummyf from "./assets/dummyf.png";
import sampleVideo from "./assets/sample.mp4";

const ScrollAnimatedSection = ({ children, className = "" }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    address: "",
    whatsapp: "",
    message: "",
  });
  const [cart, setCart] = useState([]);
  const [status, setStatus] = useState("");
  const [flipped, setFlipped] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -150]);
  const logoRotate = useTransform(scrollY, [0, 500], [0, 180]);

  // Logo flip every 5 seconds and smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    const interval = setInterval(() => setFlipped((prev) => !prev), 5000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const addToCart = (productName) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === productName);
      if (existing) {
        return prev.map((i) =>
          i.name === productName ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { name: productName, quantity: 1 }];
    });
  };

  // Add this helper function inside your component
  const generateOrderMessage = () => {
    let cartMessage = cart.length > 0 
      ? cart.map(item => `${item.name} (x${item.quantity})`).join("\n")
      : "No items in cart.";
  
    let formMessage = `
  Name: ${formData.name || ""}
  Location: ${formData.location || ""}
  Address: ${formData.address || ""}
  WhatsApp: ${formData.whatsapp || ""}
  Message: ${formData.message || ""}
    `;
  
    return `🛒 *New Order Request* 🛒
  
  📦 *Cart Items:*
  ${cartMessage}
  
  👤 *Customer Details:*
  ${formMessage}
    `;
  };
  


  const removeFromCart = (productName) => {
    setCart((prev) => prev.filter((i) => i.name !== productName));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      await axios.post("http://localhost:5000/send-message", {
        ...formData,
        cart, // send cart array directly
      });

      setStatus("Message sent successfully!");
      setFormData({
        name: "",
        location: "",
        address: "",
        whatsapp: "",
        message: "",
      });
      setCart([]);
    } catch (err) {
      console.error(err);
      setStatus("Failed to send message. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen text-white font-sans overflow-x-hidden"
      style={{ backgroundColor: "#800020" }}
    >
      {/* NAVBAR */}
      <motion.nav 
        className="flex justify-between items-center px-4 md:px-8 py-4 bg-[#6d0019] sticky top-0 z-50 shadow-lg backdrop-blur-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1 
          className="text-2xl md:text-3xl font-extrabold tracking-wide"
          whileHover={{ scale: 1.05 }}
        >
          Golden Masala
        </motion.h1>
        <ul className="flex gap-4 md:gap-6 text-sm md:text-base">
          {[
            {/* href: "#gallery", label: "Gallery" */},
            { href: "#about", label: "About Us" },
            { href: "#overview", label: "Overview" },
            { href: "#contact", label: "Order" }
          ].map((item) => (
            <li key={item.href}>
              <motion.a 
                href={item.href} 
                className="hover:text-pink-200 transition-colors duration-300 relative group"
                whileHover={{ y: -2 }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-200 group-hover:w-full transition-all duration-300"></span>
              </motion.a>
            </li>
          ))}
        </ul>
      </motion.nav>

      {/* HERO with parallax and floating, rotating logo */}
      <motion.section 
        className="flex flex-col items-center justify-center py-16 md:py-24 bg-gradient-to-b from-[#4a0011] to-[#800020] text-center relative overflow-hidden"
        style={{ y: heroY }}
      >
        {/* Floating background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-20 h-20 bg-pink-500/10 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${20 + i * 10}%`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <motion.div
          className="relative w-full max-w-md h-32 md:h-40 mx-auto mb-8"
          style={{
            rotateY: flipped ? 360 : 0,
            rotateZ: logoRotate,
          }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <img
            src={logoGM}
            alt="Golden Masala Logo"
            className="h-full w-auto mx-auto object-contain drop-shadow-2xl"
          />
        </motion.div>

        <motion.div
          className="text-center z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
             “Authentic Spices, Rooted in Tradition”
          </h2>
          <p className="text-lg md:text-xl text-pink-100 max-w-2xl mx-auto px-4">
            Where tradition meets excellence in every grain of spice
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="flex flex-wrap justify-center gap-8 mt-12 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {[
            { icon: Users, value: " 999+", label: "Happy Customers" },
            { icon: Award, value: " 5+", label: "Years Experience" },
            { icon: Star, value: "4.0", label: "Rating" },
            { icon: Heart, value: "100%", label: "Natural" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              className="text-center"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <stat.icon className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-pink-200">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* ABOUT US */}
      <ScrollAnimatedSection>
        <section id="about" className="py-16 md:py-20 px-4 md:px-8 bg-[#5b0a19]">
          <div className="max-w-6xl mx-auto">
            <motion.div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">About Us</h3>
              <div className="w-24 h-1 bg-yellow-500 mx-auto mb-8"></div>
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center md:text-left"
              >
                <div className="text-6xl md:text-8xl font-bold text-yellow-500/20 mb-4">GM</div>
                <h4 className="text-2xl font-bold mb-6 text-yellow-400">Crafted with Tradition</h4>
                <p className="text-lg text-pink-100 leading-relaxed mb-6">
                   Golden Masala is born from generations of cooking traditions, where every spice carries love, care, and memories of home. With every blend, we bring you the taste of heritage and the warmth of family.
                </p>
                <div className="space-y-4">
                  {[
                    "Premium quality spices",
                    "Traditional processing methods",
                    "100% natural ingredients",
                    "Family recipes passed down generations"
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                      <Star className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                      <span className="text-pink-100">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-8 rounded-2xl text-center text-[#800020] shadow-2xl">
                  <div className="text-4xl font-bold mb-2">Our Mission</div>
                  <p className="text-lg">
                    "To bring the authentic taste of tradition to every kitchen, 
                    ensuring that each meal becomes a celebration of flavor and heritage."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>

      {/* PRODUCT OVERVIEW */}
      <ScrollAnimatedSection>
        <section id="overview" className="py-16 md:py-20 px-4 md:px-8 bg-[#7d1526]">
          <div className="max-w-6xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Product Overview</h3>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-12"></div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative mb-8"
            >
              <img
                src={fullGM}
                alt="Golden Masala Overview"
                className="w-full max-w-4xl rounded-2xl shadow-2xl mx-auto"
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              />
            </motion.div>


            <p className="text-lg md:text-xl text-pink-100 leading-relaxed mb-8 font-calligraphy">
              At Golden Masala, food safety isn't just a regulation—it's our promise.
              We deeply respect the purity of every spice, ensuring it brings warmth
              to your table without compromising your health. Every grain is handled
              with love, care, and a dedication to your well-being.
            </p>


            {/* Dummyf flipping image */}
            <motion.img
              src={dummyf}
              alt="Dummyf"
              className="w-40 h-40 mx-auto mb-12 rounded-full shadow-lg"
              animate={{ rotateY: 360 }}
              transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "Quality Assured", desc: "Every batch tested for purity and flavor" },
                  { title: "Fresh Processing", desc: "Ground fresh to preserve natural flavor and aroma" },
                  { title: "Hygienic Packaging", desc: "Sealed to maintain freshness and quality" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="bg-[#800020] p-6 rounded-xl shadow-lg"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <h4 className="text-xl font-bold text-yellow-400 mb-3">{item.title}</h4>
                    <p className="text-pink-100">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </ScrollAnimatedSection>

      {/* GALLERY */}

      {/* ORDER */}
      <ScrollAnimatedSection>
        <section id="contact" className="py-16 md:py-20 px-4 md:px-8 bg-[#6d0019]">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-center">Place Your Order</h3>
            <div className="w-24 h-1 bg-yellow-500 mx-auto mb-12"></div>

            {/* Products + Cart side by side */}
            <div className="grid lg:grid-cols-[1.8fr,1.2fr] gap-8 items-start">
              {/* LEFT: Products */}
              <div className="space-y-6">
                {/* === Products (with images) === */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mb-4">
                  {[
                    {
                      name: "KULAMBU MASALA 500g",
                      price: 250,
                      img: MASALA500,
                      desc: "Rich aromatic blend for authentic curries.",
                    },
                    {
                      name: "KULAMBU MASALA 200g",
                      price: 100,
                      img: MASALA200,
                      desc: "Perfectly balanced spice mix for daily cooking.",
                    },
                    {
                      name: "CHICKEN MASALA 500g",
                      price: 300,
                      img: CH_MASALA500,
                      desc: "Premium masala for delicious chicken dishes.",
                    },
                    {
                      name: "CHICKEN MASALA 200g",
                      price: 130,
                      img: CH_MASALA200,
                      desc: "Handpicked spices for perfect taste in smaller packs.",
                    },
                  ].map((product, i) => (
                    <motion.div
                      key={product.name}
                      className="bg-[#800020] p-4 rounded-2xl shadow-lg group hover:shadow-2xl transition-all duration-300"
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      whileHover={{ scale: 1.02, y: -3 }}
                    >
                      <div className="relative overflow-hidden rounded-xl mb-3">
                        <img
                          src={product.img}
                          alt={product.name}
                          className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <motion.div
                          className="absolute top-2 right-2 bg-yellow-500 text-[#800020] px-2 py-1 rounded-full text-[10px] font-bold"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                        >
                          NEW
                        </motion.div>
                      </div>
                      <h4 className="text-lg font-bold mb-1 text-center leading-snug">
                        {product.name}
                      </h4>
                      <p className="text-pink-200 text-xs text-center mb-1">
                        {product.desc}
                      </p>
                      <p className="text-yellow-300 text-base font-semibold text-center mb-3">
                        ₹{product.price}
                      </p>
                      <motion.button
                        className="w-full px-3 py-2.5 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 rounded-xl text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
                        onClick={() => addToCart(product.name)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Add to List
                      </motion.button>
                    </motion.div>
                  ))}
                </div>

                {/* === Other Products (dummy list, no images) === */}
                <div className="bg-[#3b0b18] border border-[#5a1023] rounded-2xl p-4">
                  <h3 className="text-xl font-bold mb-3">Other Products</h3>
                  <ul className="divide-y divide-[#5a1023]">
                    {[
                      { name: "GOLDEN RASAM POWDER 100g", price: 60, desc: "🍲 Golden Rasam Powder 100g ,Perfect tangy rasam!" },
                      { name: "GOLDEN IDLY POWDER 100g", price: 50, desc: "🥗 Golden Idly Powder 100g ,Traditional side dish for Idly & Dosa, rich in taste & made with love." },
                      { name: "GOLDEN PURE CHILLI POWDER 100g", price: 32, desc: "🌶 Golden Pure Chilli Powder 100g, 100% pure spice!" },
                    ].map((item) => (
                      <li
                        key={item.name}
                        className="py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2"
                      >
                        <div>
                          <p className="font-semibold text-sm md:text-base">{item.name}</p>
                          <p className="text-pink-200 text-xs md:text-sm">{item.desc}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-yellow-300 font-semibold text-sm md:text-base">
                            ₹{item.price}
                          </span>
                          <motion.button
                            className="px-3 py-2 text-xs md:text-sm bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 rounded-lg font-semibold transition-all duration-300 shadow hover:shadow-md"
                            onClick={() => addToCart(item.name)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Add
                          </motion.button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* RIGHT: Compact Cart */}
              <motion.div
                className="bg-[#5b0a19] p-4 rounded-2xl shadow-xl max-h-[480px] overflow-y-auto"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <ShoppingCart className="w-5 h-5 text-yellow-400" />
                  <h4 className="text-xl font-bold">Your List</h4>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-6">
                    <ShoppingCart className="w-12 h-12 text-pink-300/50 mx-auto mb-3" />
                    <p className="text-pink-200 text-sm">No items added yet.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {cart.map((item) => (
                      <motion.div
                        key={item.name}
                        className="flex items-center justify-between bg-[#800020] px-3 py-2.5 rounded-xl"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="max-w-[70%]">
                          <div className="font-semibold text-sm leading-snug truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-pink-200">
                            Qty: {item.quantity}
                          </div>
                        </div>
                        <motion.button
                          onClick={() => removeFromCart(item.name)}
                          className="text-red-400 hover:text-red-300 transition-colors text-lg leading-none"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          ✕
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Form (full width below) */}
            <div className="mt-8 max-w-4xl mx-auto">
              <motion.form
                onSubmit={handleSubmit}
                className="bg-[#5b0a19] p-6 rounded-2xl shadow-xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Mail className="w-6 h-6 text-yellow-400" />
                  Contact Details
                </h4>

                <div className="space-y-4">
                  {[
                    { field: "name", label: "Name", icon: Users, type: "text" },
                    { field: "location", label: "Location", icon: MapPin, type: "text" },
                    { field: "address", label: "Detailed Address", icon: MapPin, type: "text" },
                    { field: "whatsapp", label: "Whatsapp Num", icon: Phone, type: "tel" }
                  ].map(({ field, label, icon: Icon, type }) => (
                    <div key={field}>
                      <label className="block mb-2 capitalize font-medium items-center gap-2">
                        <Icon className="w-4 h-4 text-yellow-400 inline mr-2" />
                        {label}
                      </label>
                      <motion.input
                        type={type}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        required
                        className="w-full p-4 rounded-xl bg:white/5 bg-white/10 border border-pink-300/20 text-white placeholder-pink-300/50 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                        whileFocus={{ scale: 1.02 }}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block mb-2 font-medium">Message</label>
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      required
                      className="w-full p-4 rounded-xl bg-white/10 border border-pink-300/20 text-white placeholder-pink-300/50 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300 resize-none"
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  className={`w-full mt-6 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-[#800020] rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
                    status === "Sending..." ||
                    !formData.name ||
                    !formData.location ||
                    !formData.address ||
                    !formData.whatsapp ||
                    !formData.message
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={
                    status === "Sending..." ||
                    !formData.name ||
                    !formData.location ||
                    !formData.address ||
                    !formData.whatsapp ||
                    !formData.message
                  }
                >
                  {status === "Sending..." ? "Sending..." : "Send Message, Our Team Will Contact You Soon..😊"}
                </motion.button>

                {status && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 text-center font-medium ${
                      status.includes("successfully") ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {status}
                  </motion.p>
                )}

                {/* Contact Buttons */}
                <div className="mt-6 flex gap-4 justify-center flex-wrap">
                  <motion.a
                    href={`https://wa.me/919500130335?text=${encodeURIComponent(generateOrderMessage())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl font-semibold transition-colors duration-300 shadow-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="w-5 h-5" />
                    WhatsApp
                  </motion.a>

                  <motion.button
                    onClick={() => {
                      const orderMessage = generateOrderMessage();
                      navigator.clipboard.writeText(orderMessage);
                      window.open("https://www.instagram.com/golden.masala_/", "_blank");
                      alert("📋 Order details copied! Just paste them in Instagram DM.");
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 rounded-xl font-semibold transition-colors duration-300 shadow-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Heart className="w-5 h-5" />
                    Instagram
                  </motion.button>
                </div>
              </motion.form>
            </div>
          </div>
        </section>
      </ScrollAnimatedSection>



      {/* FOOTER */}
      <motion.footer 
        className="py-8 bg-[#4a0011] text-center text-pink-200 border-t border-pink-500/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h5 className="text-xl font-bold text-yellow-400 mb-4">Golden Masala</h5>
              <p className="text-sm">
                Bringing authentic flavors and traditional spices to your kitchen with 
                uncompromising quality and heritage.
              </p>
            </div>
            <div>
              <h6 className="font-bold text-yellow-400 mb-4">Quick Links</h6>
              <div className="space-y-2 text-sm">
                {/*<div><a href="#gallery" className="hover:text-yellow-300 transition-colors">Gallery</a></div>}*/}
                <div><a href="#about" className="hover:text-yellow-300 transition-colors">About Us</a></div>
                <div><a href="#overview" className="hover:text-yellow-300 transition-colors">Overview</a></div>
                <div><a href="#contact" className="hover:text-yellow-300 transition-colors">Order</a></div>
              </div>
            </div>
            <div>
              <h6 className="font-bold text-yellow-400 mb-4">Contact Info</h6>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Phone className="w-4 h-4" />
                  +91 93859 98011
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Mail className="w-4 h-4" />
                  goldenmasalaooty@gmail.com
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <MapPin className="w-4 h-4" />
                  Tamil Nadu, India
                </div>
              </div>
            </div>
          </div>
          
          <motion.div 
            className="pt-6 border-t border-pink-500/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-sm">
              &copy; {new Date().getFullYear()} Golden Masala. All rights reserved.
            </p>
            <p className="text-xs mt-2 text-pink-300">
               "Made with ❤️ for those who love flavor"
            </p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}