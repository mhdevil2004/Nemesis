export default function Events() {
  return (
    <section id="events" className="py-20 px-4 relative scroll-mt-24 md:scroll-mt-28">
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Technology conference" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="font-elegant text-4xl md:text-6xl font-bold gradient-text mb-6">Events</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-purple-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Participate in exciting technical and non-technical events designed to challenge your skills and creativity
          </p>
        </div>

        {/* Technical Events */}
        <div className="mb-20">
          <h3 className="font-elegant text-3xl font-bold text-center mb-12 text-yellow-400">Technical Events</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Paper Presentation */}
            <div className="glass rounded-3xl p-6 card-hover text-center" data-testid="card-paper-presentation">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Academic presentation" 
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <h4 className="font-semibold text-xl mb-4 text-yellow-400">Paper Presentation</h4>
              <p className="text-gray-300 mb-6">Present your research and innovative ideas in AI and Data Science to a panel of expert judges.</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="bg-purple-500/20 px-3 py-1 rounded-full">Research</span>
                <span className="bg-blue-500/20 px-3 py-1 rounded-full">Innovation</span>
              </div>
            </div>

            {/* Project Expo */}
            <div className="glass rounded-3xl p-6 card-hover text-center" data-testid="card-project-expo">
              <img 
                src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Project demonstration" 
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <h4 className="font-semibold text-xl mb-4 text-purple-400">Project Expo</h4>
              <p className="text-gray-300 mb-6">Showcase your innovative projects and prototypes in AI, ML, and Data Science applications.</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="bg-green-500/20 px-3 py-1 rounded-full">Demo</span>
                <span className="bg-yellow-500/20 px-3 py-1 rounded-full">Prototype</span>
              </div>
            </div>

            {/* Code Debugging */}
            <div className="glass rounded-3xl p-6 card-hover text-center" data-testid="card-code-debugging">
              <img 
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Programming code" 
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <h4 className="font-semibold text-xl mb-4 text-blue-400">Code Debugging</h4>
              <p className="text-gray-300 mb-6">Test your programming skills by identifying and fixing bugs in complex code scenarios.</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="bg-red-500/20 px-3 py-1 rounded-full">Debugging</span>
                <span className="bg-orange-500/20 px-3 py-1 rounded-full">Logic</span>
              </div>
            </div>

            {/* Quiz */}
            <div className="glass rounded-3xl p-6 card-hover text-center" data-testid="card-technical-quiz">
              <img 
                src="https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Quiz competition" 
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <h4 className="font-semibold text-xl mb-4 text-green-400">Technical Quiz</h4>
              <p className="text-gray-300 mb-6">Challenge your knowledge in AI, Data Science, and emerging technologies through rapid-fire questions.</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="bg-blue-500/20 px-3 py-1 rounded-full">Knowledge</span>
                <span className="bg-purple-500/20 px-3 py-1 rounded-full">Speed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Non-Technical Events */}
        <div>
          <h3 className="font-elegant text-3xl font-bold text-center mb-12 text-purple-400">Non-Technical Events</h3>
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Connection */}
            <div className="glass rounded-3xl p-6 card-hover text-center" data-testid="card-connection">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Team networking" 
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <h4 className="font-semibold text-xl mb-4 text-yellow-400">Connection</h4>
              <p className="text-gray-300 mb-6">Build meaningful connections through interactive networking games and team-building activities.</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="bg-pink-500/20 px-3 py-1 rounded-full">Networking</span>
                <span className="bg-cyan-500/20 px-3 py-1 rounded-full">Teamwork</span>
              </div>
            </div>

            {/* Free Fire */}
            <div className="glass rounded-3xl p-6 card-hover text-center" data-testid="card-free-fire">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Gaming competition" 
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <h4 className="font-semibold text-xl mb-4 text-red-400">Free Fire Tournament</h4>
              <p className="text-gray-300 mb-6">Compete in the ultimate mobile gaming championship and prove your strategic gaming skills.</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="bg-red-500/20 px-3 py-1 rounded-full">Gaming</span>
                <span className="bg-orange-500/20 px-3 py-1 rounded-full">Strategy</span>
              </div>
            </div>

            {/* Twist Game */}
            <div className="glass rounded-3xl p-6 card-hover text-center" data-testid="card-twist-game">
              <img 
                src="https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Puzzle game" 
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <h4 className="font-semibold text-xl mb-4 text-cyan-400">Twist Game</h4>
              <p className="text-gray-300 mb-6">Engage in mind-bending puzzles and creative challenges that test your lateral thinking abilities.</p>
              <div className="flex justify-center space-x-4 text-sm">
                <span className="bg-indigo-500/20 px-3 py-1 rounded-full">Puzzles</span>
                <span className="bg-teal-500/20 px-3 py-1 rounded-full">Creativity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
