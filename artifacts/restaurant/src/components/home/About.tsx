import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              Not a franchise. Not fine dining. Just real food.
            </h3>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              At Spice Garden, we believe that the best meals are the ones that remind you of home. For over a decade, we've been the neighborhood's go-to spot for rich curries, tandoori specialties, and hand-crafted breads.
            </p>
            <p>
              We don't cut corners. Our spices are ground fresh daily, our curries simmer slowly for hours, and our naan is blistered to perfection in a traditional clay tandoor. When you walk through our doors, you'll be greeted by the warm aroma of cardamom and ghee—and by a team that treats you like family.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12"
          >
            <div className="p-6 bg-card rounded-2xl shadow-sm border border-border/50 text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h4 className="font-serif font-semibold text-lg text-foreground mb-2">Fresh Ingredients</h4>
              <p className="text-muted-foreground text-sm">Sourced daily from local markets to ensure maximum flavor and quality.</p>
            </div>
            <div className="p-6 bg-card rounded-2xl shadow-sm border border-border/50 text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h4 className="font-serif font-semibold text-lg text-foreground mb-2">Generous Portions</h4>
              <p className="text-muted-foreground text-sm">We believe nobody should leave our home hungry. Our servings are meant to be shared.</p>
            </div>
            <div className="p-6 bg-card rounded-2xl shadow-sm border border-border/50 text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h4 className="font-serif font-semibold text-lg text-foreground mb-2">Authentic Recipes</h4>
              <p className="text-muted-foreground text-sm">Passed down through generations, preserving the true taste of North India.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
