export default function AboutNemesis() {
  return (
    <section id="about-nemesis" className="py-20 px-4 relative scroll-mt-24 md:scroll-mt-28">
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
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
          <div className="lg:col-span-2 glass rounded-3xl p-8 card-hover">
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
          </div>

          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 card-hover">
              <i className="fas fa-calendar-check text-yellow-400 text-2xl mb-3"></i>
              <h4 className="font-semibold text-lg mb-2">Event Date</h4>
              <p className="text-gray-300" data-testid="text-event-date">October-14, 2025</p>
            </div>

            <div className="glass rounded-2xl p-6 card-hover">
              <i className="fas fa-users text-purple-400 text-2xl mb-3"></i>
              <h4 className="font-semibold text-lg mb-2">Expected Participants</h4>
              <p className="text-gray-300" data-testid="text-participants">1000+ Students</p>
            </div>

            <div className="glass rounded-2xl p-6 card-hover">
              <i className="fas fa-trophy text-blue-400 text-2xl mb-3"></i>
              <h4 className="font-semibold text-lg mb-2">Prize Pool</h4>
              <p className="text-gray-300" data-testid="text-prize-pool">Cash prize and certificates</p>
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="glass rounded-2xl p-6 text-center card-hover">
            <i className="fas fa-brain text-purple-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">AI Focus</h4>
            <p className="text-sm text-gray-400">Cutting-edge AI research and applications</p>
          </div>
          <div className="glass rounded-2xl p-6 text-center card-hover">
            <i className="fas fa-chart-line text-blue-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">Data Science</h4>
            <p className="text-sm text-gray-400">Advanced analytics and insights</p>
          </div>
          <div className="glass rounded-2xl p-6 text-center card-hover">
            <i className="fas fa-network-wired text-green-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">Networking</h4>
            <p className="text-sm text-gray-400">Connect with industry experts</p>
          </div>
          <div className="glass rounded-2xl p-6 text-center card-hover">
            <i className="fas fa-rocket text-yellow-500 text-3xl mb-4"></i>
            <h4 className="font-semibold mb-2">Innovation</h4>
            <p className="text-sm text-gray-400">Showcase groundbreaking projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
