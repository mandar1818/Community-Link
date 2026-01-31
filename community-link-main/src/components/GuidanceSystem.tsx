import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Flame,
  Droplet,
  Zap,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Phone,
} from "lucide-react";

interface GuidanceCategory {
  id: string;
  icon: React.ElementType;
  title: string;
  color: string;
  bgColor: string;
  guides: {
    title: string;
    steps: string[];
    emergency: string;
  }[];
}

const guidanceData: GuidanceCategory[] = [
  {
    id: "first_aid",
    icon: Heart,
    title: "First Aid",
    color: "text-emergency-medical",
    bgColor: "bg-emergency-medical/10",
    guides: [
      {
        title: "CPR (Cardiopulmonary Resuscitation)",
        steps: [
          "Check if the person is responsive - tap shoulders and ask loudly",
          "Call emergency services (102) immediately",
          "Place the person on a flat, hard surface",
          "Put heel of your hand on center of chest, between nipples",
          "Push hard and fast - 2 inches deep, 100-120 compressions per minute",
          "After 30 compressions, give 2 rescue breaths",
          "Continue until help arrives or person recovers",
        ],
        emergency: "102",
      },
      {
        title: "Choking - Heimlich Maneuver",
        steps: [
          "Stand behind the person and wrap arms around their waist",
          "Make a fist with one hand, place above navel",
          "Grasp fist with other hand",
          "Give quick, upward thrusts",
          "Repeat until object is expelled",
          "If person becomes unconscious, start CPR",
        ],
        emergency: "102",
      },
      {
        title: "Severe Bleeding",
        steps: [
          "Call emergency services immediately",
          "Apply direct pressure with clean cloth or bandage",
          "Keep pressure steady - don't remove cloth, add more if needed",
          "Elevate injured area above heart level if possible",
          "Keep the person warm and calm",
          "Don't remove embedded objects",
        ],
        emergency: "102",
      },
    ],
  },
  {
    id: "fire_safety",
    icon: Flame,
    title: "Fire Safety",
    color: "text-emergency-disaster",
    bgColor: "bg-emergency-disaster/10",
    guides: [
      {
        title: "Building Fire - Evacuation",
        steps: [
          "Stay calm and alert others by shouting 'FIRE!'",
          "Feel doors before opening - if hot, use alternate exit",
          "Stay low if there's smoke - crawl under the smoke",
          "Use stairs, never elevators",
          "Close doors behind you to slow fire spread",
          "Meet at designated assembly point",
          "Call 101 once outside",
        ],
        emergency: "101",
      },
      {
        title: "Clothes on Fire",
        steps: [
          "STOP - Don't run, it fans the flames",
          "DROP - Get to the ground immediately",
          "ROLL - Roll back and forth to smother flames",
          "Cover face with hands while rolling",
          "Cool burns with water, don't remove stuck clothing",
          "Seek medical attention immediately",
        ],
        emergency: "101",
      },
    ],
  },
  {
    id: "flood",
    icon: Droplet,
    title: "Flood Safety",
    color: "text-primary",
    bgColor: "bg-primary/10",
    guides: [
      {
        title: "During a Flood",
        steps: [
          "Move to higher ground immediately",
          "Never walk, swim, or drive through flood waters",
          "6 inches of water can knock you down",
          "2 feet of water can float a vehicle",
          "Stay away from downed power lines",
          "Turn off electricity at main breaker if safe",
          "Listen to official emergency broadcasts",
        ],
        emergency: "108",
      },
      {
        title: "After Flood Waters Recede",
        steps: [
          "Return only when authorities say it's safe",
          "Avoid floodwater - may be contaminated",
          "Clean and disinfect everything that got wet",
          "Check for structural damage before entering buildings",
          "Watch for snakes and animals displaced by flooding",
          "Dispose of contaminated food",
        ],
        emergency: "108",
      },
    ],
  },
  {
    id: "earthquake",
    icon: AlertTriangle,
    title: "Earthquake Safety",
    color: "text-warning",
    bgColor: "bg-warning/10",
    guides: [
      {
        title: "During an Earthquake",
        steps: [
          "DROP - Get down on hands and knees",
          "COVER - Get under sturdy furniture or cover head/neck",
          "HOLD ON - Stay put until shaking stops",
          "Stay away from windows, heavy objects, fireplaces",
          "If in bed, stay there and protect head with pillow",
          "If outside, stay in open area away from buildings",
          "If driving, pull over and stay in vehicle",
        ],
        emergency: "112",
      },
      {
        title: "After Earthquake",
        steps: [
          "Be prepared for aftershocks",
          "Check yourself and others for injuries",
          "Check for gas leaks, electrical damage",
          "Don't use matches or lighters if you smell gas",
          "Stay out of damaged buildings",
          "Use phone only for emergencies",
          "Listen to emergency broadcasts for instructions",
        ],
        emergency: "112",
      },
    ],
  },
  {
    id: "electrical",
    icon: Zap,
    title: "Electrical Emergency",
    color: "text-emergency-elderly",
    bgColor: "bg-emergency-elderly/10",
    guides: [
      {
        title: "Electric Shock",
        steps: [
          "Don't touch the person if still in contact with electricity",
          "Turn off power source if possible",
          "Use dry wood or plastic to separate person from source",
          "Call emergency services immediately",
          "Check breathing and pulse",
          "Start CPR if needed",
          "Treat burns with cool water",
        ],
        emergency: "102",
      },
    ],
  },
];

const GuidanceSystem = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [expandedGuide, setExpandedGuide] = useState<string | null>(null);

  return (
    <section id="guidance" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-warning/10 text-warning text-sm font-medium mb-4">
            Safety First
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Emergency Safety Guides
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn essential first aid and safety procedures. Being prepared can
            save lives.
          </p>
        </motion.div>

        {/* Guidance Categories */}
        <div className="max-w-4xl mx-auto space-y-4">
          {guidanceData.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card rounded-2xl border border-border overflow-hidden"
            >
              {/* Category Header */}
              <button
                onClick={() =>
                  setExpandedCategory(
                    expandedCategory === category.id ? null : category.id
                  )
                }
                className="w-full flex items-center gap-4 p-5 hover:bg-secondary/50 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${category.bgColor} flex items-center justify-center`}
                >
                  <category.icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-foreground text-lg">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.guides.length} guide
                    {category.guides.length > 1 ? "s" : ""}
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform ${
                    expandedCategory === category.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Category Content */}
              <AnimatePresence>
                {expandedCategory === category.id && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 pt-0 space-y-3">
                      {category.guides.map((guide, guideIdx) => {
                        const guideKey = `${category.id}-${guideIdx}`;
                        const isExpanded = expandedGuide === guideKey;

                        return (
                          <div
                            key={guideKey}
                            className="rounded-xl border border-border overflow-hidden"
                          >
                            <button
                              onClick={() =>
                                setExpandedGuide(isExpanded ? null : guideKey)
                              }
                              className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors"
                            >
                              <BookOpen className="w-5 h-5 text-primary shrink-0" />
                              <span className="flex-1 text-left font-medium text-foreground">
                                {guide.title}
                              </span>
                              <ChevronRight
                                className={`w-4 h-4 text-muted-foreground transition-transform ${
                                  isExpanded ? "rotate-90" : ""
                                }`}
                              />
                            </button>

                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: "auto" }}
                                  exit={{ height: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-4 pt-0 bg-secondary/30">
                                    <ol className="space-y-3 mb-4">
                                      {guide.steps.map((step, stepIdx) => (
                                        <li
                                          key={stepIdx}
                                          className="flex gap-3 text-sm"
                                        >
                                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center text-xs">
                                            {stepIdx + 1}
                                          </span>
                                          <span className="text-muted-foreground pt-0.5">
                                            {step}
                                          </span>
                                        </li>
                                      ))}
                                    </ol>

                                    <a
                                      href={`tel:${guide.emergency}`}
                                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-emergency text-sm"
                                    >
                                      <Phone className="w-4 h-4" />
                                      Emergency: {guide.emergency}
                                    </a>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuidanceSystem;
