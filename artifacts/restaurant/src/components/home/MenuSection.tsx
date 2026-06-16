import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMenuItems, useGetMenuCategories } from "@workspace/api-client-react";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories = [], isLoading: categoriesLoading } = useGetMenuCategories();
  const { data: menuItems = [], isLoading: menuLoading } = useGetMenuItems();

  const allCategories = ["All", ...categories];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch && item.isAvailable;
  });

  return (
    <section id="menu" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase">Explore</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Our Menu</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From creamy curries to fresh tandoori breads, explore our authentic North Indian offerings.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {categoriesLoading ? (
              Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-10 w-24 rounded-full" />)
            ) : (
              allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))
            )}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-card border-border/50 rounded-full"
            />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {menuLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl border border-border/50 bg-card">
                <Skeleton className="w-24 h-24 rounded-lg flex-shrink-0" />
                <div className="space-y-2 flex-grow">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))
          ) : filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-border/50 bg-card hover:shadow-md transition-shadow group"
              >
                {item.imageUrl && (
                  <div className="w-full sm:w-28 h-48 sm:h-28 rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div>
                      <h4 className="font-serif font-bold text-lg text-foreground flex items-center gap-2">
                        {item.name}
                        <div className={`w-3 h-3 rounded-sm border flex items-center justify-center flex-shrink-0 ${item.isVegetarian ? 'border-green-600' : 'border-red-600'}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${item.isVegetarian ? 'bg-green-600' : 'bg-red-600'}`} />
                        </div>
                      </h4>
                      {item.isPopular && (
                        <Badge variant="secondary" className="mt-1 bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <span className="font-bold text-primary whitespace-nowrap">₹{item.price}</span>
                  </div>
                  {item.description && (
                    <p className="text-muted-foreground text-sm line-clamp-2 mt-auto">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-1 md:col-span-2 text-center py-12 text-muted-foreground">
              No menu items found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
