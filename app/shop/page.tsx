"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Gift, ShoppingCart, Star, Package, Crown, Plus, Minus, Check, ArrowRight, Tag
} from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: "gc-50",
    category: "gift-cards",
    name: "Gift Card — $50",
    description: "Perfect gift for any car enthusiast. Redeemable for any service.",
    price: 50,
    icon: Gift,
    color: "text-sky-400",
    image: "https://images.unsplash.com/photo-1612528443702-f6741f70a049?q=80&w=400",
  },
  {
    id: "gc-100",
    category: "gift-cards",
    name: "Gift Card — $100",
    description: "The ideal gift for someone who loves their car.",
    price: 100,
    icon: Gift,
    color: "text-sky-400",
    image: "https://images.unsplash.com/photo-1612528443702-f6741f70a049?q=80&w=400",
  },
  {
    id: "gc-250",
    category: "gift-cards",
    name: "Gift Card — $250",
    description: "Premium gift card covering most of our signature services.",
    price: 250,
    icon: Gift,
    color: "text-sky-400",
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1612528443702-f6741f70a049?q=80&w=400",
  },
  {
    id: "mp-bronze",
    category: "maintenance",
    name: "Bronze Maintenance Plan",
    description: "3 months of monthly exterior washes. Perfect for budget-conscious car lovers.",
    price: 199,
    icon: Package,
    color: "text-amber-400",
    image: "https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=400",
  },
  {
    id: "mp-silver",
    category: "maintenance",
    name: "Silver Maintenance Plan",
    description: "3 months of full details. Keep your car showroom-fresh year-round.",
    price: 399,
    icon: Package,
    color: "text-slate-300",
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?q=80&w=400",
  },
  {
    id: "mp-gold",
    category: "maintenance",
    name: "Gold Maintenance Plan",
    description: "3 months of premium details with paint correction. Total vehicle perfection.",
    price: 699,
    icon: Crown,
    color: "text-yellow-400",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400",
  },
  {
    id: "prod-wax",
    category: "products",
    name: "Professional Carnauba Wax",
    description: "The same wax our technicians use. Deep gloss, long-lasting protection.",
    price: 49,
    icon: Tag,
    color: "text-purple-400",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=400",
  },
  {
    id: "prod-microfiber",
    category: "products",
    name: "Premium Microfiber Kit (12-pack)",
    description: "Ultra-soft, 480 GSM microfiber towels. Scratch-free, lint-free detailing.",
    price: 39,
    icon: Tag,
    color: "text-purple-400",
    image: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=400",
  },
  {
    id: "merch-tee",
    category: "merchandise",
    name: "Correy's Detailing Tee",
    description: "Premium heavyweight cotton. Show off your love for clean cars.",
    price: 35,
    icon: Tag,
    color: "text-emerald-400",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=400",
  },
];

const categories = [
  { id: "all", label: "All Products" },
  { id: "gift-cards", label: "Gift Cards" },
  { id: "maintenance", label: "Maintenance Plans" },
  { id: "products", label: "Detailing Products" },
  { id: "merchandise", label: "Merchandise" },
];

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  const filtered =
    activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);

  const addToCart = (product: (typeof products)[0]) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Header */}
      <div className="relative py-14 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060c14] to-black" />
        <div className="container-luxury relative z-10">
          <h1 className="section-title text-white mb-3">
            Correy's <span className="text-gradient-blue">Shop</span>
          </h1>
          <p className="text-white/50 max-w-lg mx-auto">
            Gift cards, maintenance plans, professional detailing products, and exclusive merchandise.
          </p>
        </div>
      </div>

      {/* Filters + Cart */}
      <div className="sticky top-20 z-30 bg-black/90 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="container-luxury flex items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? "bg-sky-500 text-white"
                    : "glass text-white/60 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative glass rounded-xl px-4 py-2 text-white flex items-center gap-2 hover:border-sky-500/30 transition-all shrink-0"
          >
            <ShoppingCart className="w-4 h-4 text-sky-400" />
            <span className="text-sm font-medium">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-sky-500 text-white text-xs flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Products */}
      <div className="container-luxury py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              className="card-luxury group relative"
            >
              {product.badge && (
                <div className="absolute -top-3 left-4 bg-sky-500 text-white text-xs font-bold px-3 py-0.5 rounded-full">
                  {product.badge}
                </div>
              )}

              <div className="h-40 -mx-6 -mt-6 mb-5 rounded-t-2xl overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="flex items-start gap-3 mb-3">
                <div className={`w-9 h-9 rounded-xl glass flex items-center justify-center ${product.color} shrink-0`}>
                  <product.icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-bold">{product.name}</h3>
                  <p className="text-white/50 text-sm mt-1">{product.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <span className="text-white text-2xl font-black">${product.price}</span>
                <button
                  onClick={() => addToCart(product)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    added === product.id
                      ? "bg-emerald-500 text-white"
                      : "btn-primary"
                  }`}
                >
                  {added === product.id ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="w-full max-w-md bg-[#0d0d0d] border-l border-white/10 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-white font-bold text-xl">Shopping Cart</h2>
              <button onClick={() => setCartOpen(false)} className="text-white/60 hover:text-white">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-white/30">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="glass rounded-xl p-4 flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm">{item.name}</p>
                        <p className="text-white/50 text-xs">${item.price} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            setCart((prev) =>
                              prev.map((i) => (i.id === item.id ? { ...i, qty: Math.max(0, i.qty - 1) } : i)).filter((i) => i.qty > 0)
                            )
                          }
                          className="w-7 h-7 rounded-lg glass flex items-center justify-center text-white/60 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-white w-5 text-center text-sm">{item.qty}</span>
                        <button
                          onClick={() =>
                            setCart((prev) =>
                              prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
                            )
                          }
                          className="w-7 h-7 rounded-lg glass flex items-center justify-center text-white/60 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-white font-bold">${item.price * item.qty}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10">
                <div className="flex justify-between mb-4">
                  <span className="text-white/60">Total</span>
                  <span className="text-white font-bold text-2xl">${cartTotal}</span>
                </div>
                <button className="btn-primary w-full justify-center py-4">
                  Checkout with Stripe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
