import { motion } from 'framer-motion';

export default function BusRoutes() {
  const routes = [
    {
      title: "Kanyakumari - Nagercoil Route",
      description: "Direct connectivity from Kanyakumari town to the college campus via Nagercoil.",
      frequency: "Every 30 minutes",
      price: "₹25",
      duration: "45 minutes",
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "Thiruvananthapuram Express",
      description: "Express service from Thiruvananthapuram Central to college via NH66.",
      frequency: "Every 1 hour",
      price: "₹45",
      duration: "1.5 hours",
      color: "from-purple-500 to-blue-500"
    },
    {
      title: "Marthandam - Kulasekaram",
      description: "Local route connecting Marthandam and Kulasekaram to the college.",
      frequency: "Every 20 minutes",
      price: "₹15",
      duration: "25 minutes",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Colachel - Rajakkamangalam",
      description: "Coastal route serving fishing communities and nearby towns.",
      frequency: "Every 45 minutes",
      price: "₹20",
      duration: "35 minutes",
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Special Event Shuttle",
      description: "Dedicated shuttle service during NEMESIS 2025 from major transport hubs.",
      frequency: "Event Days Only",
      price: "Free Service",
      duration: "Varies",
      color: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <section id="bus-routes" className="py-20 px-4 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-elegant text-4xl md:text-6xl font-bold gradient-text mb-6">Bus Routes</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-purple-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300">Easy transportation options to reach our campus</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 timeline-line rounded-full"></div>

          <div className="space-y-8">
            {routes.map((route, index) => (
              <motion.div
                key={index}
                initial={index % 2 === 0 ? { x: -80, opacity: 0 } : { x: 80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: index * 0.1, type: 'spring', bounce: 0.3 }}
                className="flex flex-col md:flex-row md:items-start md:space-x-8 space-y-4 md:space-y-0" 
                data-testid={`route-${index}`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${route.color} rounded-full flex items-center justify-center relative z-10 self-center md:self-auto`}>
                  {index === routes.length - 1 ? (
                    <i className="fas fa-star text-white text-xl"></i>
                  ) : (
                    <i className="fas fa-bus text-white text-xl"></i>
                  )}
                </div>
                <motion.div
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: index * 0.1 + 0.1, type: 'spring', bounce: 0.3 }}
                  className="glass rounded-2xl p-6 flex-1 card-hover"
                >
                  <h3 className="font-semibold text-xl mb-3 text-yellow-400">{route.title}</h3>
                  <p className="text-gray-300 mb-4">{route.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-purple-500/20 px-3 py-1 rounded-full text-sm">{route.frequency}</span>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      route.price === "Free Service" 
                        ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold" 
                        : "bg-blue-500/20"
                    }`}>
                      {route.price}
                    </span>
                    <span className="bg-green-500/20 px-3 py-1 rounded-full text-sm">{route.duration}</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
