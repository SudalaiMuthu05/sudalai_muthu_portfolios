import { Mail, Github, Linkedin, MapPin } from "lucide-react";

const Contact = () => {
  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "sudalaimuthu@example.com",
      href: "mailto:sudalaimuthu@example.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/SudalaiMuthu05",
      href: "https://github.com/SudalaiMuthu05",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/ssudalaimuthu2005",
      href: "https://www.linkedin.com/in/ssudalaimuthu2005/",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chennai, Tamil Nadu, India",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-[2px] bg-white/40 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Open to collaboration, research discussions, and AI engineering opportunities.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {contactLinks.map((link, index) => (
            <div
              key={index}
              className="bg-[#161616] border border-white/10 rounded-xl p-6 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-white/5"
            >
              {link.href ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                    <link.icon className="w-6 h-6 text-white/70" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {link.label}
                    </h3>
                    <p className="text-gray-400 hover:text-white transition">
                      {link.value}
                    </p>
                  </div>
                </a>
              ) : (
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                    <link.icon className="w-6 h-6 text-white/70" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {link.label}
                    </h3>
                    <p className="text-gray-400">{link.value}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-14 text-center">
          <a
            href="mailto:sudalaimuthu@example.com"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition shadow-md"
          >
            <Mail size={18} />
            Send Message
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;