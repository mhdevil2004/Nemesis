import { motion } from 'framer-motion';

export default function AboutCollege() {
  return (
    <section id="about-college" className="py-20 px-4 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-elegant text-4xl md:text-6xl font-bold gradient-text mb-6">About Our College</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="glass rounded-3xl p-8 card-hover"
          >
            <img 
              src="https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="College building exterior" 
              className="w-full h-64 object-cover rounded-2xl mb-6"
            />
            
            <h3 className="font-elegant text-2xl font-semibold mb-4 text-yellow-400">Excellence in Education</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Annai Vailankanni College of Engineering stands as a beacon of technical excellence and innovation. 
              Established with the vision of nurturing future engineers and technologists, our institution has been 
              at the forefront of providing quality education in engineering and technology.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 glass-dark rounded-xl">
                <i className="fas fa-graduation-cap text-yellow-400 text-2xl mb-2"></i>
                <p className="font-semibold" data-testid="text-alumni-count">5000+</p>
                <p className="text-sm text-gray-400">Alumni</p>
              </div>
              <div className="text-center p-4 glass-dark rounded-xl">
                <i className="fas fa-users text-purple-400 text-2xl mb-2"></i>
                <p className="font-semibold" data-testid="text-faculty-count">200+</p>
                <p className="text-sm text-gray-400">Faculty</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
              className="glass rounded-3xl p-8 card-hover"
            >
              <i className="fas fa-award text-yellow-400 text-3xl mb-4"></i>
              <h3 className="font-elegant text-xl font-semibold mb-3">Accreditation & Recognition</h3>
              <p className="text-gray-300">
                Our college is accredited by NAAC and approved by AICTE, ensuring world-class education standards 
                and internationally recognized degrees.
              </p>
            </motion.div>

            <motion.div
              initial={{ x: 80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
              className="glass rounded-3xl p-8 card-hover"
            >
              <i className="fas fa-lightbulb text-purple-400 text-3xl mb-4"></i>
              <h3 className="font-elegant text-xl font-semibold mb-3">Innovation Hub</h3>
              <p className="text-gray-300">
                State-of-the-art laboratories, research centers, and innovation hubs that foster creativity 
                and practical learning among students.
              </p>
            </motion.div>

            <motion.div
              initial={{ y: -80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
              className="glass rounded-3xl p-8 card-hover"
            >
              <i className="fas fa-handshake text-blue-400 text-3xl mb-4"></i>
              <h3 className="font-elegant text-xl font-semibold mb-3">Industry Partnerships</h3>
              <p className="text-gray-300">
                Strong industry collaborations providing students with internships, placements, and 
                real-world project experiences.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
