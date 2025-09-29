import { useEffect } from "react";
import LoadingScreen from "@/components/loading-screen";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutNemesis from "@/components/about-nemesis";
import MissionVision from "@/components/mission-vision";
import Events from "@/components/events";
import LocationMap from "@/components/location-map";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-slide-up');
        }
      });
    }, observerOptions);
    
    // Observe all sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <LoadingScreen />
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 text-white">
        <Navigation />
        <HeroSection />
        <AboutNemesis />
        <MissionVision />
        <Events />
        <LocationMap />
        <Footer />
      </main>
    </>
  );
}
