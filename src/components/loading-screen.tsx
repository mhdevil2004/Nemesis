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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-opacity duration-500">
      <div className="text-center">
        {/* Loading Rings */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-yellow-400 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-r-purple-500 animate-spin" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute inset-4 rounded-full border-4 border-transparent border-b-blue-400 animate-spin"></div>
        </div>
        
        <h1 className="font-calligraphy text-4xl md:text-6xl loading-text mb-4">NEMESIS 2025</h1>
        <p className="text-gray-300 text-lg animate-pulse">Loading Excellence...</p>
        
        {/* Progress Bar */}
        <div className="w-64 h-1 bg-gray-700 rounded-full mx-auto mt-8 overflow-hidden">
          <div 
            id="progress-bar" 
            className="h-full bg-gradient-to-r from-yellow-400 to-purple-500 rounded-full transform -translate-x-full transition-transform duration-[3000ms] ease-out"
          ></div>
        </div>
      </div>
    </div>
  );
}
