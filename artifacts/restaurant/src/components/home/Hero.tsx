import { motion } from "framer-motion";
import { Link } from "wouter";
import heroBg from "@/assets/images/hero-bg.png";
import { Star } from "lucide-react";

export function Hero() {
  const scrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <div className="flex items-center justify-center gap-2 text-yellow-400 mb-4">
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <span className="text-white ml-2 font-medium tracking-wide">4.8 Google Rating</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            Authentic Flavors, <br />
            <span className="text-primary">Real Family Care.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 font-medium">
            123 Main Street, Bandra West, Mumbai
          </p>
          
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
            A warm neighborhood gem where every dish tells a story. Generous portions, fresh spices ground daily, and a kitchen that treats every customer like family.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <a 
              href="https://wa.me/919876543210?text=Hello%20Spice%20Garden!%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#20bd5a] transition-colors text-center"
            >
              Order on WhatsApp
            </a>
            
            <Link href="/order" className="w-full sm:w-auto bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors text-center">
              Pre-Order Pickup
            </Link>

            <button 
              onClick={scrollToMenu}
              className="w-full sm:w-auto bg-white/10 text-white border border-white/20 backdrop-blur-sm px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-colors text-center"
            >
              View Menu
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
