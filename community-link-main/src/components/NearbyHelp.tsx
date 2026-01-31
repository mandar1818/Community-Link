import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Building2,
  Shield,
  Droplets,
  Navigation,
  Phone,
  Clock,
  Search,
  Locate,
  ExternalLink,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "sonner";

interface NearbyPlace {
  id: string;
  name: string;
  type: "hospital" | "police" | "blood_bank" | "fire";
  address: string;
  phone: string;
  distance: string;
  lat: number;
  lng: number;
  open24h: boolean;
}

// Demo nearby places
const demoPlaces: NearbyPlace[] = [
  {
    id: "1",
    name: "City General Hospital",
    type: "hospital",
    address: "123 Medical Center Drive",
    phone: "+91 123-456-7890",
    distance: "0.8 km",
    lat: 28.6139,
    lng: 77.209,
    open24h: true,
  },
  {
    id: "2",
    name: "Central Police Station",
    type: "police",
    address: "45 Law Enforcement Ave",
    phone: "100",
    distance: "1.2 km",
    lat: 28.615,
    lng: 77.211,
    open24h: true,
  },
  {
    id: "3",
    name: "Red Cross Blood Bank",
    type: "blood_bank",
    address: "78 Donation Street",
    phone: "+91 987-654-3210",
    distance: "1.5 km",
    lat: 28.612,
    lng: 77.207,
    open24h: false,
  },
  {
    id: "4",
    name: "District Fire Station",
    type: "fire",
    address: "56 Emergency Lane",
    phone: "101",
    distance: "2.1 km",
    lat: 28.617,
    lng: 77.205,
    open24h: true,
  },
  {
    id: "5",
    name: "Apollo Hospital",
    type: "hospital",
    address: "890 Healthcare Blvd",
    phone: "+91 111-222-3333",
    distance: "2.5 km",
    lat: 28.619,
    lng: 77.213,
    open24h: true,
  },
  {
    id: "6",
    name: "Metro Blood Center",
    type: "blood_bank",
    address: "34 Life Avenue",
    phone: "+91 444-555-6666",
    distance: "3.0 km",
    lat: 28.621,
    lng: 77.202,
    open24h: true,
  },
];

const typeConfig = {
  hospital: {
    icon: Building2,
    color: "text-emergency-medical",
    bg: "bg-emergency-medical/10",
    label: "Hospital",
  },
  police: {
    icon: Shield,
    color: "text-emergency-safety",
    bg: "bg-emergency-safety/10",
    label: "Police",
  },
  blood_bank: {
    icon: Droplets,
    color: "text-emergency-blood",
    bg: "bg-emergency-blood/10",
    label: "Blood Bank",
  },
  fire: {
    icon: Building2,
    color: "text-emergency-disaster",
    bg: "bg-emergency-disaster/10",
    label: "Fire Station",
  },
};

const NearbyHelp = () => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number }>({
    lat: 28.6139,
    lng: 77.209,
  });
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<NearbyPlace | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const getLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          toast.success("Location updated successfully!");
          setIsLocating(false);
        },
        () => {
          toast.info("Using default location. Enable GPS for accurate results.");
          setIsLocating(false);
        }
      );
    } else {
      setIsLocating(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  const filteredPlaces = demoPlaces.filter((place) => {
    const matchesType = !selectedType || place.type === selectedType;
    const matchesSearch =
      !searchQuery ||
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const filterButtons = [
    { type: null, label: "All" },
    { type: "hospital", label: "Hospitals" },
    { type: "police", label: "Police" },
    { type: "blood_bank", label: "Blood Banks" },
    { type: "fire", label: "Fire Stations" },
  ];

  const openInMaps = (place: NearbyPlace) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
    window.open(url, "_blank");
  };

  return (
    <section id="nearby" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Location Based Help
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Find Nearby Emergency Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Locate hospitals, police stations, blood banks, and relief centers near you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Map Placeholder with Interactive Elements */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 h-[500px] rounded-2xl overflow-hidden shadow-lg relative bg-gradient-to-br from-primary/5 to-primary/10 border border-border"
          >
            {/* Map Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Map Markers Visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* User Location Marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="relative">
                    <div className="w-4 h-4 bg-primary rounded-full animate-pulse" />
                    <div className="absolute inset-0 w-4 h-4 bg-primary rounded-full animate-ping" />
                  </div>
                  <span className="absolute top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-primary whitespace-nowrap bg-background/80 px-2 py-1 rounded">
                    You are here
                  </span>
                </div>

                {/* Place Markers */}
                {filteredPlaces.slice(0, 6).map((place, idx) => {
                  const config = typeConfig[place.type];
                  const positions = [
                    { top: "25%", left: "30%" },
                    { top: "35%", left: "65%" },
                    { top: "60%", left: "25%" },
                    { top: "70%", left: "60%" },
                    { top: "20%", left: "50%" },
                    { top: "55%", left: "75%" },
                  ];
                  const pos = positions[idx] || { top: "50%", left: "50%" };

                  return (
                    <motion.button
                      key={place.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      onClick={() => setSelectedPlace(place)}
                      className={`absolute z-10 ${selectedPlace?.id === place.id ? "z-30" : ""}`}
                      style={{ top: pos.top, left: pos.left }}
                    >
                      <div className={`w-10 h-10 rounded-full ${config.bg} border-2 border-card shadow-lg flex items-center justify-center transition-transform hover:scale-110 ${selectedPlace?.id === place.id ? "ring-2 ring-primary scale-110" : ""}`}>
                        <config.icon className={`w-5 h-5 ${config.color}`} />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-20">
              <Button
                size="sm"
                variant="secondary"
                className="gap-2 shadow-md"
                onClick={getLocation}
                disabled={isLocating}
              >
                <Locate className={`w-4 h-4 ${isLocating ? "animate-spin" : ""}`} />
                {isLocating ? "Locating..." : "My Location"}
              </Button>
              <a
                href={`https://www.google.com/maps?q=${userLocation.lat},${userLocation.lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="sm" variant="secondary" className="gap-2 shadow-md w-full">
                  <ExternalLink className="w-4 h-4" />
                  Open Maps
                </Button>
              </a>
            </div>

            {/* Location Info */}
            <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 shadow-md z-20">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-medium text-foreground">
                  {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search nearby places..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 rounded-xl"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {filterButtons.map((btn) => (
                <Button
                  key={btn.type || "all"}
                  size="sm"
                  variant={selectedType === btn.type ? "default" : "outline"}
                  onClick={() => setSelectedType(btn.type)}
                  className="rounded-lg"
                >
                  {btn.label}
                </Button>
              ))}
            </div>

            {/* Places List */}
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2">
              {filteredPlaces.map((place) => {
                const config = typeConfig[place.type];
                return (
                  <div
                    key={place.id}
                    onClick={() => setSelectedPlace(place)}
                    className={`p-4 rounded-xl border border-border bg-card hover:shadow-md transition-all cursor-pointer ${
                      selectedPlace?.id === place.id ? "ring-2 ring-primary" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center shrink-0`}>
                        <config.icon className={`w-5 h-5 ${config.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground truncate">
                            {place.name}
                          </h4>
                          {place.open24h && (
                            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-xs">
                              <Clock className="w-3 h-3" />
                              24/7
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate mb-2">
                          {place.address}
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Navigation className="w-3 h-3" />
                            {place.distance}
                          </span>
                          <a
                            href={`tel:${place.phone}`}
                            className="flex items-center gap-1 text-primary hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Phone className="w-3 h-3" />
                            Call
                          </a>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openInMaps(place);
                            }}
                            className="flex items-center gap-1 text-primary hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Directions
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NearbyHelp;
