import { Link } from "wouter";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-bold text-primary">Spice Garden</h3>
          <p className="text-muted-foreground">
            Authentic North Indian cuisine, crafted with love and served with warmth. A neighborhood gem where every meal feels like home.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-lg mb-4 text-white">Contact</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>123 Main Street</li>
            <li>Bandra West, Mumbai 400050</li>
            <li>+91 98765 43210</li>
            <li>hello@spicegarden.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-lg mb-4 text-white">Hours</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li>Mon - Thu: 11am - 10pm</li>
            <li>Fri - Sat: 11am - 11pm</li>
            <li>Sunday: 12pm - 9pm</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-semibold text-lg mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/order" className="text-muted-foreground hover:text-primary transition-colors">Order Pickup</Link></li>
            <li><Link href="/loyalty" className="text-muted-foreground hover:text-primary transition-colors">Loyalty Program</Link></li>
            <li><Link href="/feedback" className="text-muted-foreground hover:text-primary transition-colors">Leave Feedback</Link></li>
            <li><Link href="/menu-qr" className="text-muted-foreground hover:text-primary transition-colors">Digital Menu</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-muted-foreground/20 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Spice Garden. All rights reserved.</p>
      </div>
    </footer>
  );
}
