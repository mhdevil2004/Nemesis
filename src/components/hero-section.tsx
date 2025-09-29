import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const [refreshKey] = useState(() => Date.now());
  const [imageError, setImageError] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [showNemesis, setShowNemesis] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const fullText = 'Annai Vailankanni College of Engineering';
  const timerRef = useRef<number>();
  const animationTimeout = useRef<number>();
  const typewriterTimeout = useRef<number>();
  
  // Function to reset animations (can be called if needed)
  const resetAnimations = useCallback(() => {
    // Clear any existing timeouts
    if (timerRef.current) clearTimeout(timerRef.current);
    if (animationTimeout.current) clearTimeout(animationTimeout.current);
    if (typewriterTimeout.current) clearTimeout(typewriterTimeout.current);
    
    // Reset all states
    setShowNemesis(false);
    setShowButtons(false);
    setDisplayText('');
    setCurrentIndex(0);
    setIsDeleting(false);
    setTypingSpeed(100);
    
    // Force reflow to reset animations
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const _ = document.body.offsetHeight;
    
    // Reinitialize animations
    setShowNemesis(true);
    typewriterTimeout.current = setTimeout(() => {
      setDisplayText(fullText[0]);
      setCurrentIndex(1);
    }, 100);
    
    animationTimeout.current = setTimeout(() => {
      setShowButtons(true);
    }, 1200);
    
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (animationTimeout.current) clearTimeout(animationTimeout.current);
      if (typewriterTimeout.current) clearTimeout(typewriterTimeout.current);
    };
  }, [fullText]);
  
  // Handle animations on mount
  useEffect(() => {
    // Initial animation start
    const startInitialAnimation = () => {
      setShowNemesis(true);
      
      // Start typewriter effect after a small delay
      typewriterTimeout.current = setTimeout(() => {
        setDisplayText(fullText[0]);
        setCurrentIndex(1);
      }, 100);
      
      // Show buttons after a delay
      animationTimeout.current = setTimeout(() => {
        setShowButtons(true);
      }, 1200);
    };
    
    const timer = setTimeout(startInitialAnimation, 50);
    
    // Cleanup function
    return () => {
      clearTimeout(timer);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (animationTimeout.current) clearTimeout(animationTimeout.current);
      if (typewriterTimeout.current) clearTimeout(typewriterTimeout.current);
    };
  }, [fullText]);
  
  // Typewriter effect
  useEffect(() => {
    if (!showNemesis) return;
    
    // Function to get typing speed based on screen size
    const getTypingSpeed = () => {
      if (window.innerWidth < 640) return 80; // Mobile
      if (window.innerWidth < 1024) return 100; // Tablet
      return 120; // Desktop
    };
    
    const type = () => {
      if (isDeleting) {
        setDisplayText(prev => prev.slice(0, -1));
        setCurrentIndex(prev => prev - 1);
        setTypingSpeed(30); // Faster when deleting
      } else {
        setDisplayText(fullText.slice(0, currentIndex + 1));
        setCurrentIndex(prev => prev + 1);
        setTypingSpeed(getTypingSpeed());
      }
    };

    const handleTyping = () => {
      if (isDeleting) {
        if (currentIndex === 0) {
          setIsDeleting(false);
          setTypingSpeed(500);
        } else {
          type();
        }
      } else {
        if (currentIndex === fullText.length) {
          setTypingSpeed(2000);
          setIsDeleting(true);
        } else {
          type();
        }
      }
    };

    timerRef.current = setTimeout(handleTyping, typingSpeed);
    
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentIndex, isDeleting, typingSpeed, fullText, showNemesis]);
  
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
      className="min-h-screen pt-24 md:pt-28 flex items-center justify-center relative overflow-hidden" 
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

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Typewriter Text */}
        <div className="flex justify-center items-center w-full">
          <h1 className="font-calligraphy text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 min-h-[3.5rem] sm:min-h-[4.5rem] md:min-h-[5.5rem] text-center px-4 w-full">
            <span className="text-white inline-block max-w-full overflow-hidden">
              <span className="inline-block">
                {displayText}
                <span className="animate-pulse">|</span>
              </span>
            </span>
          </h1>
        </div>
        
  <div className="w-full mb-4 sm:mb-6 max-w-4xl mx-auto flex flex-col items-center justify-center px-4">
          {/* NEMESIS with Drop Animation */}
          <motion.h1
            key={`nemesis-${refreshKey}`}
            initial={{ y: -120, opacity: 0 }}
            animate={showNemesis ? { y: 0, opacity: 1 } : { y: -120, opacity: 0 }}
            transition={{ duration: 0.9, type: 'spring', bounce: 0.4 }}
            className="font-calligraphy text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 animate-gradient">
              NEMESIS 2025
            </span>
          </motion.h1>
          
          {/* Date Display */}
          <div className="flex flex-col items-center gap-2 my-6 group">
            <span className="text-yellow-400 text-lg sm:text-xl font-semibold tracking-wider save-the-date">
              SAVE THE DATE
            </span>
            <div className="relative group-hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-purple-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative px-6 py-2 bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-full border border-purple-500/30">
                <span className="text-white font-bold text-2xl sm:text-3xl md:text-4xl tracking-wider">
                  OCTOBER 14
                </span>
              </div>
            </div>
          </div>
          
          <p className="text-base sm:text-xl md:text-2xl text-gray-300 font-elegant mt-6">
            National Level Technical Symposium
          </p>
        </div>

        {/* Buttons with Rise Animation */}
        <div 
          key={`buttons-${refreshKey}`}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            key={`register-${refreshKey}`}
            initial={{ y: 120, opacity: 0 }}
            animate={showButtons ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.1 }}
            className="glass hover:bg-white/20 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 group"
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
            className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 group"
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