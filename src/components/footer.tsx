export default function Footer() {
  const socialLinks = [
    { icon: "fab fa-facebook-f", color: "from-blue-500 to-purple-500", testId: "social-facebook", url: "#" },
    { icon: "fab fa-twitter", color: "from-blue-400 to-blue-600", testId: "social-twitter", url: "#" },
    { icon: "fab fa-instagram", color: "from-purple-500 to-pink-500", testId: "social-instagram", url: "https://www.instagram.com/nemesis.2k25?igsh=MWZ6NjZzd3QyaG9wbw==" },
    { icon: "fab fa-linkedin-in", color: "from-blue-600 to-blue-800", testId: "social-linkedin", url: "#" }
  ];

  const quickLinks = [
    { text: "Home", href: "#home" },
    { text: "About College", href: "#about-college" },
    { text: "About Nemesis", href: "#about-nemesis" },
    { text: "Events", href: "#events" },
    { text: "Location", href: "#location" }
  ];

  const eventLinks = [
    { text: "Paper Presentation", href: "#" },
    { text: "Project Expo", href: "#" },
    { text: "Code Debugging", href: "#" },
    { text: "Technical Quiz", href: "#" },
    { text: "Gaming Events", href: "#" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="py-16 px-4 bg-gradient-to-t from-slate-900 to-transparent scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* College Info */}
          <div>
            <h3 className="font-calligraphy text-3xl gradient-text mb-4">NEMESIS 2025</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              The premier national-level technical symposium showcasing innovation in AI and Data Science.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-gradient-to-br ${link.color} rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300`}
                  data-testid={link.testId}
                >
                  <i className={`${link.icon} text-white`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-yellow-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-left"
                    data-testid={`footer-link-${link.text.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Events */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-purple-400">Events</h4>
            <ul className="space-y-3">
              {eventLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                    data-testid={`footer-event-${link.text.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-blue-400">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <i className="fas fa-map-marker-alt text-yellow-400"></i>
                <p className="text-gray-400 text-sm" data-testid="footer-address">AVK Nagar, Kanyakumari</p>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-yellow-400"></i>
                <p className="text-gray-400 text-sm" data-testid="footer-phone">04652 266500</p>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope text-yellow-400"></i>
                <p className="text-gray-400 text-sm" data-testid="footer-email">info@avce.edu.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0" data-testid="copyright">
              © 2025 Annai Vailankanni College of Engineering. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300" data-testid="footer-privacy">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300" data-testid="footer-terms">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300" data-testid="footer-support">Support</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
