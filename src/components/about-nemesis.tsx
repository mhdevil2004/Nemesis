import { motion } from 'framer-motion';

export default function AboutNemesis() {
  return (
    <section id="about-nemesis" className="py-20 px-4 relative scroll-mt-24 md:scroll-mt-28">
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1526378726238-2e8e91d95707" 
          alt="Technology circuit background" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="font-elegant text-4xl md:text-6xl font-bold gradient-text mb-6">About Nemesis</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-400 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="lg:col-span-2 glass rounded-3xl p-8 card-hover"
          >
            <h3 className="font-script text-4xl text-yellow-400 mb-6">The Genesis of Innovation</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Nemesis is the prestigious national-level symposium conducted by the B.Tech Artificial Intelligence 
              and Data Science Department of Annai Vailankanni College of Engineering. This technical extravaganza 
              brings together brilliant minds from across the nation to showcase innovation, creativity, and 
              technical excellence.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              The symposium serves as a platform for students to present their research, exchange ideas, 
              and compete in various technical and non-technical events. It embodies the spirit of learning, 
              collaboration, and technological advancement.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <span className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-full text-sm font-semibold">
                #ArtificialIntelligence
              </span>
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 rounded-full text-sm font-semibold text-black">
                #DataScience
              </span>
              <span className="bg-gradient-to-r from-green-400 to-blue-500 px-4 py-2 rounded-full text-sm font-semibold">
                #Innovation
              </span>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <i className="fas fa-calendar-check text-yellow-400 text-2xl mb-3"></i>
              <h4 className="font-semibold text-lg mb-2">Event Date</h4>
              <p className="text-gray-300" data-testid="text-event-date">October-14, 2025</p>
            </motion.div>

            

            <motion.div
              initial={{ x: 80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <i className="fas fa-trophy text-blue-400 text-2xl mb-3"></i>
              <h4 className="font-semibold text-lg mb-2">Prize Pool</h4>
              <p className="text-gray-300" data-testid="text-prize-pool">Cash prize and certificates</p>
            </motion.div>

              {/* Instagram Card */}
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
                className="glass rounded-2xl p-6 card-hover flex flex-col items-center"
              >
                <a
                  href="https://www.instagram.com/nemesis.2k25?igsh=MWZ6NjZzd3QyaG9wbw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center w-full"
                >
                  <i className="fab fa-instagram text-pink-500 text-2xl mb-3"></i>
                  <h4 className="font-semibold text-lg mb-2">Follow Us</h4>
                  <p className="text-gray-300 text-center">@nemesis.2k25</p>
                  <span className="mt-2 inline-block bg-gradient-to-r from-pink-500 to-yellow-500 text-white px-4 py-1 rounded-full text-xs font-semibold">Instagram</span>
                </a>
              </motion.div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="glass rounded-2xl p-6 text-center card-hover"
          >
            <i className="fas fa-brain text-purple-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">AI Focus</h4>
            <p className="text-sm text-gray-400">Cutting-edge AI research and applications</p>
          </motion.div>
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="glass rounded-2xl p-6 text-center card-hover"
          >
            <i className="fas fa-chart-line text-blue-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">Data Science</h4>
            <p className="text-sm text-gray-400">Advanced analytics and insights</p>
          </motion.div>
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="glass rounded-2xl p-6 text-center card-hover"
          >
            <i className="fas fa-network-wired text-green-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">Networking</h4>
            <p className="text-sm text-gray-400">Connect with industry experts</p>
          </motion.div>
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="glass rounded-2xl p-6 text-center card-hover"
          >
            <i className="fas fa-rocket text-yellow-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">Innovation</h4>
            <p className="text-sm text-gray-400">Showcase groundbreaking projects</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
