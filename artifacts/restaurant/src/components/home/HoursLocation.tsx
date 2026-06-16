import { motion } from "framer-motion";
import { Clock, MapPin, Phone } from "lucide-react";
import { useGetBusinessHours } from "@workspace/api-client-react";

const DAY_LABELS: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

const DAY_ORDER = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${ampm}`;
}

function isOpenNow(hoursObj: Record<string, { open: string; close: string; isOpen: boolean }>) {
  const now = new Date();
  const dayKey = DAY_ORDER[now.getDay() === 0 ? 6 : now.getDay() - 1];
  const dayData = hoursObj[dayKey];
  if (!dayData || !dayData.isOpen) return false;
  const [oh, om] = dayData.open.split(":").map(Number);
  const [ch, cm] = dayData.close.split(":").map(Number);
  const nowMins = now.getHours() * 60 + now.getMinutes();
  return nowMins >= oh * 60 + om && nowMins < ch * 60 + cm;
}

export function HoursLocation() {
  const { data: businessHours } = useGetBusinessHours();
  const hoursObj = businessHours?.hours as Record<string, { open: string; close: string; isOpen: boolean }> | undefined;

  const open = hoursObj ? isOpenNow(hoursObj) : true;

  return (
    <section id="location" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Visit Us</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Hours & Location</h3>
              <p className="text-muted-foreground text-lg">
                Join us for a meal in our warm, welcoming dining room. We look forward to hosting you.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-foreground">Address</h4>
                  <p className="text-muted-foreground mt-1">
                    123 Main Street<br />
                    Bandra West, Mumbai 400050
                  </p>
                  <a
                    href="https://maps.google.com/?q=123+Main+Street+Bandra+West+Mumbai+400050"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-primary font-medium hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-serif font-bold text-lg text-foreground">Opening Hours</h4>
                    {open ? (
                      <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">Open Now</span>
                    ) : (
                      <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">Closed</span>
                    )}
                  </div>
                  <ul className="space-y-2 text-muted-foreground w-full max-w-sm">
                    {hoursObj
                      ? DAY_ORDER.filter(k => hoursObj[k]).map(key => {
                          const d = hoursObj[key];
                          return (
                            <li key={key} className="flex justify-between border-b border-border/50 pb-2 last:border-0">
                              <span className="font-medium text-foreground/80">{DAY_LABELS[key]}</span>
                              <span>
                                {d.isOpen ? `${formatTime(d.open)} – ${formatTime(d.close)}` : "Closed"}
                              </span>
                            </li>
                          );
                        })
                      : (
                        <>
                          <li className="flex justify-between border-b border-border/50 pb-2"><span className="font-medium text-foreground/80">Mon – Thu</span><span>11:00 AM – 10:00 PM</span></li>
                          <li className="flex justify-between border-b border-border/50 pb-2"><span className="font-medium text-foreground/80">Fri – Sat</span><span>11:00 AM – 11:00 PM</span></li>
                          <li className="flex justify-between last:border-0"><span className="font-medium text-foreground/80">Sunday</span><span>12:00 PM – 9:00 PM</span></li>
                        </>
                      )
                    }
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-foreground">Contact</h4>
                  <p className="text-muted-foreground mt-1">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full h-[500px] rounded-2xl overflow-hidden shadow-lg border border-border/50"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120663.85698305881!2d72.77536484196726!3d19.07689104040924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1709214300000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
