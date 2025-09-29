import React from "react";

export default function LocationMap() {
  const quickLinks = [
    { icon: "fas fa-user-plus", text: "Registration", color: "text-yellow-400", href: "#" },
    { icon: "fas fa-calendar", text: "Schedule", color: "text-purple-400", href: "#" },
    { icon: "fas fa-bed", text: "Accommodation", color: "text-blue-400", href: "#" },
    { icon: "fas fa-question-circle", text: "FAQ", color: "text-green-400", href: "#" }
  ];

  return (
    <section id="location" className="py-20 px-4 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-elegant text-4xl md:text-6xl font-bold gradient-text mb-6">Location</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-purple-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300">Find us easily with our interactive map and directions</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map Container */}
          <div className="glass rounded-3xl p-8 card-hover">
            <h3 className="font-elegant text-2xl font-semibold mb-6 text-yellow-400">Campus Location</h3>
            
            {/* Google Maps Embed */}
            <div className="relative w-full h-80 rounded-2xl overflow-hidden mb-6">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.8419851234567!2d77.4236111!3d8.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAnnai%20Vailankanni%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
                title="College Location Map"
              ></iframe>
            </div>
            
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Annai+Vailankanni+College+of+Engineering,+AVK+Nagar,+Pothaiyadi+Salai,+Azhagappapuram.P.O,+Kanyakumari,+Tamil+Nadu,+India"
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full block text-center bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:scale-105"
            >
              <i className="fas fa-directions mr-2"></i>
              Get Directions
            </a>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="glass rounded-3xl p-8 card-hover">
              <h3 className="font-elegant text-2xl font-semibold mb-6 text-purple-400">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                    <i className="fas fa-map-marker-alt text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Address</h4>
                    <p className="text-gray-300">
                      Annai Vailankanni College of Engineering<br/>
                      AVK Nagar, Pothaiyadi Salai<br/>
                      Azhagappapuram.P.O, Kanyakumari<br/>
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <i className="fas fa-envelope text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Email</h4>
                    <p className="text-gray-300">info@avce.edu.in</p>
                    <p className="text-gray-300">nemesis2025@avce.edu.in</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <i className="fas fa-phone text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Phone</h4>
                    <p className="text-gray-300">+91 04652 266500</p>
                    <p className="text-gray-300">+91 9876543210 (NEMESIS Helpline)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="glass rounded-3xl p-8 card-hover">
              <h3 className="font-elegant text-2xl font-semibold mb-6 text-blue-400">Quick Links</h3>
              <div className="grid grid-cols-2 gap-4">
                {quickLinks.map((link, index) => (
                  <a 
                    key={index} 
                    href={link.href} 
                    className="glass-dark hover:bg-white/10 p-4 rounded-xl text-left transition-all duration-300 hover:scale-105"
                  >
                    <i className={`${link.icon} ${link.color} mb-2`}></i>
                    <p className="font-semibold">{link.text}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
