import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Prevent scrolling during loading
    document.body.style.overflow = 'hidden';
    
    // Start progress animation
    const progressBar = document.getElementById('progress-bar');
    setTimeout(() => {
      if (progressBar) {
        progressBar.style.transform = 'translateX(0)';
      }
    }, 500);
    
    // Hide loading screen after animation
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = 'auto';
    }, 3500);

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-opacity duration-500 p-4">
      {/* NEMESIS Logo */}
      <div className="relative w-full max-w-md mb-6">
        <img 
          src="/src/components/assets/Generated Image September 25, 2025 - 10_45PM.png" 
          alt="NEMESIS 2025" 
          className="w-full h-auto max-h-[200px] object-contain animate-float mx-auto rounded-2xl"
          style={{ animationDuration: '8s' }}
        />
      </div>
      
      <div className="text-center w-full max-w-2xl mx-auto">
        {/* Animated Title */}
        <h1 className="font-calligraphy text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-500 to-blue-400 mb-2">
          NEMESIS 2025
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-pulse">
          Loading Excellence...
        </p>
        
        {/* Enhanced Progress Bar */}
        <div className="w-80 max-w-full h-2 bg-gray-800 rounded-full mx-auto overflow-hidden shadow-lg">
          <div 
            id="progress-bar" 
            className="h-full bg-gradient-to-r from-yellow-400 via-purple-500 to-blue-500 rounded-full transform -translate-x-full transition-transform duration-[3000ms] ease-out"
          ></div>
        </div>
        
        {/* Loading Animation */}
        <div className="flex justify-center mt-8 space-x-2">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.1}s`,
                animationDuration: '1s',
                animationIterationCount: 'infinite'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
