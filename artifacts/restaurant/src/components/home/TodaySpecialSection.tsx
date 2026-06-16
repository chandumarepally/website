import { motion } from "framer-motion";
import { useGetTodaySpecial } from "@workspace/api-client-react";
import specialImg from "@/assets/images/special.png";

export function TodaySpecialSection() {
  const { data: special, isLoading, isError } = useGetTodaySpecial();

  if (isLoading || isError || !special || !special.isActive) {
    return null; // Don't show the section if no active special
  }

  return (
    <section className="py-20 bg-[#FFF3E3]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-xl relative z-10">
              <img 
                src={special.imageUrl || specialImg} 
                alt={special.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 bg-primary/10 rounded-full blur-2xl -z-10" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 space-y-6"
          >
            <div className="inline-block bg-primary text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-sm">
              {special.badgeText || "Today's Special"}
            </div>
            
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              {special.name}
            </h3>
            
            <p className="text-lg text-muted-foreground">
              {special.description}
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <span className="text-4xl font-bold text-primary">₹{special.price}</span>
              {special.originalPrice && (
                <span className="text-2xl text-muted-foreground line-through decoration-destructive decoration-2">
                  ₹{special.originalPrice}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
