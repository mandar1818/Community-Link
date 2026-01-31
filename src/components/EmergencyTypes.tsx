import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Shield,
  Droplets,
  AlertTriangle,
  Users,
  UtensilsCrossed,
  Phone,
  MapPin,
  ArrowRight,
  X,
} from "lucide-react";
import { Button } from "./ui/button";

interface EmergencyType {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  actions: string[];
  hotline: string;
}

const emergencyTypes: EmergencyType[] = [
  {
    id: "medical",
    icon: Heart,
    title: "Medical Emergency",
    description: "Accidents, heart attacks, strokes, severe injuries",
    color: "text-emergency-medical",
    bgColor: "bg-emergency-medical/10",
    actions: ["Call ambulance", "Find nearby hospitals", "First aid guide"],
    hotline: "102",
  },
  {
    id: "safety",
    icon: Shield,
    title: "Personal Safety",
    description: "Threats, harassment, dangerous situations",
    color: "text-emergency-safety",
    bgColor: "bg-emergency-safety/10",
    actions: ["Send SOS alert", "Share live location", "Contact police"],
    hotline: "100",
  },
  {
    id: "blood",
    icon: Droplets,
    title: "Blood Required",
    description: "Urgent blood donation requests",
    color: "text-emergency-blood",
    bgColor: "bg-emergency-blood/10",
    actions: ["Find blood banks", "Contact donors", "Blood type match"],
    hotline: "1910",
  },
  {
    id: "disaster",
    icon: AlertTriangle,
    title: "Natural Disaster",
    description: "Floods, earthquakes, fires, cyclones",
    color: "text-emergency-disaster",
    bgColor: "bg-emergency-disaster/10",
    actions: ["Find safe zones", "Relief centers", "Evacuation routes"],
    hotline: "108",
  },
  {
    id: "elderly",
    icon: Users,
    title: "Elderly Assistance",
    description: "Help for seniors living alone",
    color: "text-emergency-elderly",
    bgColor: "bg-emergency-elderly/10",
    actions: ["Request volunteer", "Medical check", "Daily assistance"],
    hotline: "14567",
  },
  {
    id: "food",
    icon: UtensilsCrossed,
    title: "Food Crisis",
    description: "Food shortage, hunger relief needed",
    color: "text-emergency-food",
    bgColor: "bg-emergency-food/10",
    actions: ["Find food banks", "NGO contacts", "Community kitchen"],
    hotline: "1967",
  },
];

const EmergencyTypes = () => {
  const [selectedType, setSelectedType] = useState<EmergencyType | null>(null);

  return (
    <section id="emergency" className="py-24 bg-background relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Emergency Response
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Type of Help Do You Need?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your emergency type and we'll connect you with the right resources instantly.
          </p>
        </motion.div>

        {/* Emergency Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {emergencyTypes.map((type, index) => (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedType(type)}
              className={`group p-6 rounded-2xl border border-border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1 ${type.bgColor}`}
            >
              <div className={`w-14 h-14 rounded-xl ${type.bgColor} flex items-center justify-center mb-4`}>
                <type.icon className={`w-7 h-7 ${type.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {type.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {type.description}
              </p>
              <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                <span>Get Help</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Emergency Modal */}
        <AnimatePresence>
          {selectedType && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
              onClick={() => setSelectedType(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-lg relative"
              >
                <button
                  onClick={() => setSelectedType(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>

                <div className={`w-16 h-16 rounded-xl ${selectedType.bgColor} flex items-center justify-center mb-6`}>
                  <selectedType.icon className={`w-8 h-8 ${selectedType.color}`} />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {selectedType.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {selectedType.description}
                </p>

                {/* Quick Actions */}
                <div className="space-y-3 mb-6">
                  {selectedType.actions.map((action, idx) => (
                    <button
                      key={idx}
                      className="w-full flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-secondary transition-colors text-left"
                    >
                      <MapPin className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">{action}</span>
                    </button>
                  ))}
                </div>

                {/* Emergency Hotline */}
                <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        Emergency Hotline
                      </p>
                      <p className="text-2xl font-bold text-accent">
                        {selectedType.hotline}
                      </p>
                    </div>
                    <a
                      href={`tel:${selectedType.hotline}`}
                      className="flex items-center gap-2 px-5 py-3 btn-emergency rounded-xl"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default EmergencyTypes;
