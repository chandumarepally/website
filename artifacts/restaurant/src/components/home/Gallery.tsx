import { motion } from "framer-motion";
import gal1 from "@/assets/images/gallery-1.png";
import gal2 from "@/assets/images/gallery-2.png";
import gal3 from "@/assets/images/gallery-3.png";
import gal4 from "@/assets/images/gallery-4.png";
import gal5 from "@/assets/images/gallery-5.png";

const images = [gal1, gal2, gal3, gal4, gal5];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#1A0E04] text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase">Gallery</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">A Feast for the Eyes</h3>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img 
                src={img} 
                alt={`Spice Garden food ${index + 1}`} 
                className="w-full h-auto object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
