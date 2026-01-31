import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Droplets,
  HandHelping,
  Check,
  User,
  Phone,
  Mail,
  MapPin,
  Loader2,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "sonner";

interface VolunteerType {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
}

const volunteerTypes: VolunteerType[] = [
  {
    id: "blood_donor",
    icon: Droplets,
    title: "Blood Donor",
    description: "Register as a blood donor to help save lives",
  },
  {
    id: "emergency_helper",
    icon: Heart,
    title: "Emergency Helper",
    description: "Respond to nearby emergency assistance requests",
  },
  {
    id: "community_volunteer",
    icon: HandHelping,
    title: "Community Volunteer",
    description: "Help elderly, disabled, or those in need",
  },
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const VolunteerRegistration = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    bloodGroup: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleType = (id: string) => {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedTypes.length === 0) {
      toast.error("Please select at least one volunteer type");
      return;
    }

    if (!formData.name || !formData.phone) {
      toast.error("Please fill in required fields");
      return;
    }

    if (selectedTypes.includes("blood_donor") && !formData.bloodGroup) {
      toast.error("Please select your blood group");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Thank you for registering as a volunteer!");
  };

  if (isSubmitted) {
    return (
      <section id="volunteer" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-lg mx-auto text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              You're a Hero! 🦸
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Thank you for joining our volunteer network. You'll be notified when
              someone nearby needs your help.
            </p>
            <Button
              onClick={() => {
                setIsSubmitted(false);
                setSelectedTypes([]);
                setFormData({
                  name: "",
                  phone: "",
                  email: "",
                  address: "",
                  bloodGroup: "",
                });
              }}
              variant="outline"
              className="rounded-xl"
            >
              Register Another Volunteer
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="volunteer" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium mb-4">
            Join the Community
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Become a Volunteer Hero
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Register as a volunteer and help save lives in your community. Every
            hero counts!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Volunteer Type Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Select Volunteer Type(s)
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {volunteerTypes.map((type) => {
                const isSelected = selectedTypes.includes(type.id);
                return (
                  <button
                    key={type.id}
                    onClick={() => toggleType(type.id)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-md"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${
                        isSelected ? "bg-primary text-primary-foreground" : "bg-secondary"
                      }`}
                    >
                      <type.icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {type.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {type.description}
                    </p>
                    {isSelected && (
                      <div className="mt-3 flex items-center gap-2 text-sm text-primary font-medium">
                        <Check className="w-4 h-4" />
                        Selected
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Registration Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Personal Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="pl-10 h-12 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    required
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="pl-10 h-12 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="pl-10 h-12 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Address / Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Your locality or city"
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    className="pl-10 h-12 rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Blood Group Selection - Show only if Blood Donor is selected */}
            {selectedTypes.includes("blood_donor") && (
              <div className="mb-8">
                <label className="block text-sm font-medium text-foreground mb-3">
                  Blood Group *
                </label>
                <div className="flex flex-wrap gap-2">
                  {bloodGroups.map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => handleInputChange("bloodGroup", group)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        formData.bloodGroup === group
                          ? "bg-emergency-blood text-white"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-safe py-6 text-lg rounded-xl gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Registering...
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5" />
                  Register as Volunteer
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default VolunteerRegistration;
