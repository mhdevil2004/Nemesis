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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-opacity duration-500 p-0">
      <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto text-center min-h-screen px-2 py-6 sm:px-4 sm:py-8" style={{justifyContent: 'center', minHeight: '100vh'}}>
        {/* Animated Title */}
        <h1 className="font-script text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4 tracking-tight animate-fade-in" style={{letterSpacing: '-2px'}}>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-500 to-blue-500 bg-[length:200%_auto] animate-gradient">
            NEMESIS 2025
          </span>
        </h1>
        <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 animate-pulse font-elegant font-semibold">
          Beyond Control
        </p>
        {/* Enhanced Progress Bar */}
        <div className="w-full max-w-[220px] xs:max-w-xs sm:max-w-md h-3 bg-gray-800 rounded-full mx-auto overflow-hidden shadow-lg mb-6">
          <div 
            id="progress-bar" 
            className="h-full bg-gradient-to-r from-yellow-400 via-purple-500 to-blue-500 rounded-full transform -translate-x-full transition-transform duration-[3000ms] ease-out"
          ></div>
        </div>
        {/* Loading Animation */}
        <div className="flex justify-center mt-6 space-x-2">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className="w-3 h-3 xs:w-4 xs:h-4 bg-yellow-400 rounded-full animate-bounce shadow-lg"
              style={{
                animationDelay: `${i * 0.12}s`,
                animationDuration: '1.1s',
                animationIterationCount: 'infinite'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
