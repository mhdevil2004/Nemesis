import { useState, useEffect } from "react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'nav-blur' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div 
            className="font-calligraphy text-2xl font-bold gradient-text cursor-pointer"
            onClick={() => scrollToSection('home')}
            data-testid="logo-nemesis"
          >
            NEMESIS 2025
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="hover:text-yellow-400 transition-colors duration-300"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about-nemesis')} 
              className="hover:text-yellow-400 transition-colors duration-300"
              data-testid="nav-about-nemesis"
            >
              About Nemesis
            </button>
            <button 
              onClick={() => scrollToSection('mission-vision')} 
              className="hover:text-yellow-400 transition-colors duration-300"
              data-testid="nav-mission-vision"
            >
              Mission & Vision
            </button>
            <button 
              onClick={() => scrollToSection('events')} 
              className="hover:text-yellow-400 transition-colors duration-300"
              data-testid="nav-events"
            >
              Events
            </button>
            <button 
              onClick={() => scrollToSection('location')} 
              className="hover:text-yellow-400 transition-colors duration-300"
              data-testid="nav-location"
            >
              Location
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="hover:text-yellow-400 transition-colors duration-300"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:text-yellow-400 focus:outline-none"
            data-testid="mobile-menu-button"
            aria-label="Open menu"
          >
            {/* Font Awesome Hamburger */}
            <i className="fas fa-bars text-2xl sm:text-3xl" style={{display: 'inline'}}></i>
            {/* Fallback SVG Hamburger */}
            <svg className="inline-block ml-2 sm:ml-0" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'middle'}}>
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-dark">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button 
              onClick={() => scrollToSection('home')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about-college')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-about-college"
            >
              About College
            </button>
            <button 
              onClick={() => scrollToSection('about-nemesis')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-about-nemesis"
            >
              About Nemesis
            </button>
            <button 
              onClick={() => scrollToSection('mission-vision')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-mission-vision"
            >
              Mission & Vision
            </button>
            <button 
              onClick={() => scrollToSection('events')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-events"
            >
              Events
            </button>
            <button 
              onClick={() => scrollToSection('bus-routes')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-bus-routes"
            >
              Bus Routes
            </button>
            <button 
              onClick={() => scrollToSection('location')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-location"
            >
              Location
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block px-3 py-2 hover:text-yellow-400 transition-colors w-full text-left"
              data-testid="mobile-nav-contact"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
