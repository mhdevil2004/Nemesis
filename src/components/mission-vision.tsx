export default function MissionVision() {
  return (
    <section id="mission-vision" className="py-20 px-4 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-elegant text-4xl md:text-6xl font-bold gradient-text mb-6">Mission & Vision</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mission Card */}
          <div className="glass rounded-3xl p-8 card-hover relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-full -translate-y-16 translate-x-16"></div>
            
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-bullseye text-white text-2xl"></i>
              </div>
              
              <h3 className="font-elegant text-3xl font-bold mb-6 text-yellow-400">Our Mission</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                To provide a platform that fosters innovation, creativity, and technical excellence among 
                students while promoting collaborative learning and knowledge sharing in the fields of 
                Artificial Intelligence and Data Science.
              </p>
              
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <i className="fas fa-check-circle text-yellow-400 mr-3"></i>
                  Foster innovation and creativity
                </li>
                <li className="flex items-center text-gray-300">
                  <i className="fas fa-check-circle text-yellow-400 mr-3"></i>
                  Promote collaborative learning
                </li>
                <li className="flex items-center text-gray-300">
                  <i className="fas fa-check-circle text-yellow-400 mr-3"></i>
                  Showcase technical excellence
                </li>
              </ul>
            </div>
          </div>

          {/* Vision Card */}
          <div className="glass rounded-3xl p-8 card-hover relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full -translate-y-16 translate-x-16"></div>
            
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-eye text-white text-2xl"></i>
              </div>
              
              <h3 className="font-elegant text-3xl font-bold mb-6 text-purple-400">Our Vision</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                To become the premier national-level symposium that inspires the next generation of AI and 
                Data Science professionals, creating a community of innovators who will shape the future 
                of technology and society.
              </p>
              
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <i className="fas fa-star text-purple-400 mr-3"></i>
                  Premier national symposium
                </li>
                <li className="flex items-center text-gray-300">
                  <i className="fas fa-star text-purple-400 mr-3"></i>
                  Inspire future professionals
                </li>
                <li className="flex items-center text-gray-300">
                  <i className="fas fa-star text-purple-400 mr-3"></i>
                  Shape technology's future
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
