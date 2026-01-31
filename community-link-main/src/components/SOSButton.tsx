import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, MapPin, Phone, Send, X, Check, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "sonner";

interface TrustedContact {
  id: string;
  name: string;
  phone: string;
  email: string;
}

const SOSButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [contacts, setContacts] = useState<TrustedContact[]>([
    { id: "1", name: "Emergency Contact 1", phone: "", email: "" },
  ]);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          toast.success("Location captured successfully!");
        },
        (error) => {
          toast.error("Could not get your location. Please enable GPS.");
        }
      );
    }
  };

  const addContact = () => {
    if (contacts.length < 5) {
      setContacts([
        ...contacts,
        { id: Date.now().toString(), name: "", phone: "", email: "" },
      ]);
    }
  };

  const updateContact = (id: string, field: keyof TrustedContact, value: string) => {
    setContacts(
      contacts.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const removeContact = (id: string) => {
    if (contacts.length > 1) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  const sendSOS = async () => {
    if (!location) {
      toast.error("Please capture your location first!");
      return;
    }

    const validContacts = contacts.filter((c) => c.phone || c.email);
    if (validContacts.length === 0) {
      toast.error("Please add at least one contact!");
      return;
    }

    setIsSending(true);

    // Simulate sending SOS
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSending(false);
    setIsSent(true);

    toast.success("SOS Alert sent to all your trusted contacts!");

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSent(false);
      setIsOpen(false);
    }, 3000);
  };

  return (
    <>
      {/* Floating SOS Button */}
      <motion.button
        onClick={() => {
          setIsOpen(true);
          getLocation();
        }}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full btn-emergency flex items-center justify-center animate-pulse-emergency"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Shield className="w-7 h-7" />
        <span className="sr-only">SOS Emergency</span>
      </motion.button>

      {/* SOS Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
            onClick={() => !isSending && setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl p-6 md:p-8 max-w-md w-full shadow-lg relative overflow-hidden"
            >
              {/* Animated rings */}
              {isSending && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-32 h-32 rounded-full border-4 border-accent"
                      initial={{ scale: 0.5, opacity: 1 }}
                      animate={{ scale: 3, opacity: 0 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    />
                  ))}
                </div>
              )}

              <button
                onClick={() => !isSending && setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary transition-colors z-10"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>

              {/* Success State */}
              {isSent ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-10 h-10 text-success" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    SOS Sent!
                  </h3>
                  <p className="text-muted-foreground">
                    Your trusted contacts have been notified with your location.
                  </p>
                </motion.div>
              ) : (
                <>
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Shield className="w-7 h-7 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        SOS Emergency Alert
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Send your location to trusted contacts
                      </p>
                    </div>
                  </div>

                  {/* Location Status */}
                  <div className="p-4 rounded-xl bg-secondary/50 mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className={`w-5 h-5 ${location ? "text-success" : "text-muted-foreground"}`} />
                      <div className="flex-1">
                        {location ? (
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              Location Captured
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                            </p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              Getting your location...
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Please allow location access
                            </p>
                          </div>
                        )}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={getLocation}
                        className="shrink-0"
                      >
                        Refresh
                      </Button>
                    </div>
                  </div>

                  {/* Trusted Contacts */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-foreground">
                        Trusted Contacts
                      </h4>
                      {contacts.length < 5 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={addContact}
                          className="text-primary"
                        >
                          + Add Contact
                        </Button>
                      )}
                    </div>
                    <div className="space-y-3 max-h-48 overflow-y-auto">
                      {contacts.map((contact, idx) => (
                        <div
                          key={contact.id}
                          className="p-3 rounded-lg border border-border bg-background"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Input
                              placeholder="Name"
                              value={contact.name}
                              onChange={(e) =>
                                updateContact(contact.id, "name", e.target.value)
                              }
                              className="flex-1 h-8 text-sm"
                            />
                            {contacts.length > 1 && (
                              <button
                                onClick={() => removeContact(contact.id)}
                                className="p-1 hover:bg-secondary rounded"
                              >
                                <X className="w-4 h-4 text-muted-foreground" />
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <Input
                              placeholder="Phone"
                              value={contact.phone}
                              onChange={(e) =>
                                updateContact(contact.id, "phone", e.target.value)
                              }
                              className="h-8 text-sm"
                            />
                            <Input
                              placeholder="Email"
                              value={contact.email}
                              onChange={(e) =>
                                updateContact(contact.id, "email", e.target.value)
                              }
                              className="h-8 text-sm"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Send Button */}
                  <Button
                    onClick={sendSOS}
                    disabled={isSending || !location}
                    className="w-full btn-emergency py-6 text-lg rounded-xl gap-2"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending SOS...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send SOS Alert
                      </>
                    )}
                  </Button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SOSButton;
