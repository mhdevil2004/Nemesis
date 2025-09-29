import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Fallback to a solid color if image fails to load
  const backgroundStyle = imageError 
    ? { backgroundColor: '#1e1b4b' } // A dark blue color as fallback
    : {};
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen pt-24 md:pt-28 flex items-center justify-center relative overflow-hidden" style={backgroundStyle}>
      {/* Background Image and Overlay */}
      <div className="absolute inset-0">
        {!imageError && (
          <img 
            src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
            alt="" 
            className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="eager"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-blue-900/60 to-slate-900/80"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-12 h-12 sm:w-20 sm:h-20 bg-yellow-400/20 rounded-full animate-float"></div>
      <div 
        className="hidden sm:block absolute top-40 right-20 w-16 h-16 bg-purple-500/20 rounded-full animate-float" 
        style={{ animationDelay: '1s' }}
      ></div>
      <div 
        className="hidden sm:block absolute bottom-40 left-20 w-12 h-12 bg-blue-400/20 rounded-full animate-float" 
        style={{ animationDelay: '2s' }}
      ></div>

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <h1 className="font-calligraphy text-4xl sm:text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          <span className="block text-white mb-2">Annai Vailankanni</span>
          <span className="block text-white mb-4">College of Engineering</span>
        </h1>
        
        <div className="mb-6 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-7xl gradient-text animate-glow leading-none">
            <span className="inline-block">NEMESIS</span>{' '}
            <span className="inline-block sm:ml-2">2025</span>
          </h2>
          
          {/* Date Display */}
          <div className="flex flex-col items-center gap-2 my-6">
            <span className="text-yellow-400 text-lg sm:text-xl font-semibold tracking-wider">SAVE THE DATE</span>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-purple-500 rounded-full blur opacity-30"></div>
              <div className="relative px-6 py-2 bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-full border border-purple-500/30">
                <span className="text-white font-bold text-2xl sm:text-3xl md:text-4xl tracking-wider">
                  OCTOBER 14
                </span>
              </div>
            </div>
          </div>
          
          <p className="text-base sm:text-xl md:text-2xl text-gray-300 font-elegant animate-slide-up mt-6">
            National Level Technical Symposium
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <button 
            className="glass hover:bg-white/20 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            data-testid="button-register"
          >
            <i className="fas fa-calendar-alt mr-2"></i>
            Register Now
          </button>
          <button 
            onClick={() => scrollToSection('about-nemesis')}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
            data-testid="button-learn-more"
          >
            <i className="fas fa-info-circle mr-2"></i>
            Learn More
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
        <p className="text-sm text-gray-300 mt-2">Scroll Down</p>
      </div>
    </section>
  );
}
