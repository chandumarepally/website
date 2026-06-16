import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";

const reviews = [
  {
    name: "Rahul Sharma",
    text: "The best Butter Chicken I've had outside of Delhi. The garlic naan was perfectly blistered and soft. A true hidden gem in the neighborhood.",
  },
  {
    name: "Priya Patel",
    text: "You can taste the freshness in their spices. The Dal Makhani is rich and creamy, just like home. Highly recommend booking ahead for weekends!",
  },
  {
    name: "Aman Singh",
    text: "Generous portions and incredible flavors. The staff is always so welcoming and treats us like family every time we visit.",
  },
  {
    name: "Neha Gupta",
    text: "I hosted my family dinner here and it was perfect. The biryani is authentic, fragrant, and perfectly spiced. 10/10.",
  },
  {
    name: "Vikram Desai",
    text: "Incredible ambiance and even better food. The Palak Paneer is unmatched. Spice Garden never disappoints.",
  }
];

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (emblaApi) {
      const autoplayId = setInterval(() => {
        emblaApi.scrollNext();
      }, 5000);
      return () => clearInterval(autoplayId);
    }
  }, [emblaApi]);

  return (
    <section id="reviews" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 p-32 opacity-5 pointer-events-none text-primary">
        <Quote size={400} />
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            <span className="text-2xl font-bold ml-2">4.8</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">What our guests say</h3>
          <p className="text-muted-foreground">Loved by locals, rated highly on Google.</p>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {reviews.map((review, index) => (
              <div key={index} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] px-4">
                <div className="bg-background border border-border/50 p-8 rounded-2xl h-full shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex gap-1 text-yellow-400 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg text-foreground italic mb-6 leading-relaxed">
                    "{review.text}"
                  </p>
                  <div className="font-serif font-bold text-primary">
                    — {review.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
