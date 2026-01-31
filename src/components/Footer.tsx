import { Heart, Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const Footer = () => {
  const emergencyNumbers = [
    { label: "Police", number: "100" },
    { label: "Fire", number: "101" },
    { label: "Ambulance", number: "102" },
    { label: "Emergency", number: "112" },
    { label: "Disaster", number: "108" },
    { label: "Women Helpline", number: "181" },
  ];

  const quickLinks = [
    { label: "Emergency Types", href: "#emergency" },
    { label: "Find Nearby Help", href: "#nearby" },
    { label: "Become a Volunteer", href: "#volunteer" },
    { label: "Safety Guides", href: "#guidance" },
  ];

  const resources = [
    { label: "First Aid Training", href: "#" },
    { label: "Blood Donation", href: "#" },
    { label: "Disaster Preparedness", href: "#" },
    { label: "Community Guidelines", href: "#" },
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Emergency Numbers Strip */}
      <div className="bg-accent py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 flex-wrap text-sm font-medium text-accent-foreground">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Emergency Numbers:
            </span>
            {emergencyNumbers.map((num) => (
              <a
                key={num.number}
                href={`tel:${num.number}`}
                className="hover:underline"
              >
                {num.label}: <strong>{num.number}</strong>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-bold text-lg text-background">
                  LifeLine
                </span>
                <span className="text-xs font-medium text-accent ml-1">360</span>
              </div>
            </a>
            <p className="text-background/70 mb-6 text-sm leading-relaxed">
              A community-powered smart emergency and support platform connecting
              people to nearby help, volunteers, and essential services.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="mailto:help@lifeline360.org"
                className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
              >
                <Mail className="w-4 h-4" />
                help@lifeline360.org
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Serving Communities Worldwide
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-background mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-background mb-4">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-sm flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-semibold text-background mb-4">Get Involved</h4>
            <p className="text-background/70 text-sm mb-4">
              Join our network of volunteers and help save lives in your
              community.
            </p>
            <a
              href="#volunteer"
              className="inline-flex items-center gap-2 px-4 py-2 btn-safe rounded-lg text-sm"
            >
              <Heart className="w-4 h-4" />
              Become a Volunteer
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">
            © 2024 LifeLine 360. Made with ❤️ for communities everywhere.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a
              href="#"
              className="text-background/50 hover:text-background transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-background/50 hover:text-background transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-background/50 hover:text-background transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
