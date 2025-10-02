import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const [refreshKey] = useState(() => Date.now());
  const [imageError, setImageError] = useState(false);
  // Remove typewriter effect states
  const [showNemesis, setShowNemesis] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const fullText = 'Annai Vailankanni College of Engineering';
  const animationTimeout = useRef<number>();
  
  // Remove resetAnimations and typewriter logic
  
  useEffect(() => {
    setShowNemesis(true);
    animationTimeout.current = setTimeout(() => {
      setShowButtons(true);
    }, 1200);
    return () => {
      if (animationTimeout.current) clearTimeout(animationTimeout.current);
    };
  }, []);
  
  // Remove typewriter effect
  
  const backgroundStyle = imageError 
    ? { backgroundColor: '#1e1b4b' }
    : {};

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen pt-20 md:pt-28 flex items-center justify-center relative overflow-hidden" 
      style={backgroundStyle}
    >
      {/* Background Image and Overlay */}
      <div className="absolute inset-0">
        <img 
          src="/images/sy8.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
          loading="lazy"
        />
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

  <div className="relative z-10 text-center px-2 sm:px-4 max-w-lg sm:max-w-6xl mx-auto flex flex-col items-center justify-center">
        {/* Constant College Name Text */}
        <div className="flex justify-center items-center w-full">
          <h1 className="font-calligraphy text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 min-h-[3.5rem] sm:min-h-[4.5rem] md:min-h-[5.5rem] text-center px-2 w-full">
            <span className="text-white inline-block max-w-full overflow-hidden break-words">
              Annai Vailankanni College of Engineering
            </span>
          </h1>
        </div>
        
    <div className="w-full mb-4 sm:mb-6 max-w-md sm:max-w-4xl mx-auto flex flex-col items-center justify-center px-2 sm:px-4">
          {/* NEMESIS with Drop Animation */}
          <motion.h1
            key={`nemesis-${refreshKey}`}
            initial={{ y: -120, opacity: 0 }}
            animate={showNemesis ? { y: 0, opacity: 1 } : { y: -120, opacity: 0 }}
            transition={{ duration: 0.9, type: 'spring', bounce: 0.4 }}
            className="font-calligraphy text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 sm:mb-6 tracking-tight"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 animate-gradient">
              NEMESIS 2025
            </span>
          </motion.h1>
          
          {/* Date Display */}
          <div className="flex flex-col items-center gap-2 my-4 sm:my-6 group">
            <span className="text-yellow-400 text-lg sm:text-xl font-semibold tracking-wider save-the-date">
              SAVE THE DATE
            </span>
            <div className="relative group-hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-purple-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative px-4 py-2 sm:px-6 bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-full border border-purple-500/30">
                <span className="text-white font-bold text-xl sm:text-3xl md:text-4xl tracking-wider">
                  OCTOBER 14
                </span>
              </div>
            </div>
          </div>
          
          <p className="text-sm sm:text-xl md:text-2xl text-gray-300 font-elegant mt-4 sm:mt-6">
            National Level Technical Symposium
          </p>
        </div>

        {/* Buttons with Rise Animation */}
        <div 
          key={`buttons-${refreshKey}`}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full"
        >
          <motion.button
            key={`register-${refreshKey}`}
            initial={{ y: 120, opacity: 0 }}
            animate={showButtons ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.1 }}
            className="glass hover:bg-white/20 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
            data-testid="button-register"
          >
            <i className="fas fa-calendar-alt mr-2 group-hover:scale-110 transition-transform duration-300"></i>
            Register Now
          </motion.button>
          <motion.button
            key={`learnmore-${refreshKey}`}
            initial={{ y: 120, opacity: 0 }}
            animate={showButtons ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.2 }}
            onClick={() => scrollToSection('about-nemesis')}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
            data-testid="button-learn-more"
          >
            <i className="fas fa-info-circle mr-2 group-hover:scale-110 transition-transform duration-300"></i>
            Learn More
          </motion.button>
        </div>
      </div>


      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
        <p className="text-sm text-gray-300 mt-2">Scroll Down</p>
      </div>
    </section>
  );
}