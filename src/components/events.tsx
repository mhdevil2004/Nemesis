import React from 'react';
import { motion } from 'framer-motion';

interface EventItem {
  id: string;
  title: string;
  description: string;
  image: string;
  color: 'yellow' | 'purple' | 'blue' | 'green' | 'red' | 'pink' | 'indigo';
  rules: string[];
  teamSize: string;
  tags: string[];
}

const directions = ['left', 'right', 'up', 'down'];

const getInitial = (direction: string) => {
  switch (direction) {
    case 'left': return { x: -80, opacity: 0 };
    case 'right': return { x: 80, opacity: 0 };
    case 'up': return { y: -80, opacity: 0 };
    case 'down': return { y: 80, opacity: 0 };
    default: return { opacity: 0 };
  }
};

const getAnimate = { x: 0, y: 0, opacity: 1 };

const EventCard: React.FC<{ event: EventItem; direction: string; index: number }> = ({ event, direction, index }) => {
  const colorVariants = {
    yellow: 'text-yellow-400',
    purple: 'text-purple-400',
    blue: 'text-blue-400',
    green: 'text-green-400',
    red: 'text-red-400',
    pink: 'text-pink-400',
    indigo: 'text-indigo-400'
  };

  const borderVariants = {
    yellow: 'border-yellow-400/30',
    purple: 'border-purple-400/30',
    blue: 'border-blue-400/30',
    green: 'border-green-400/30',
    red: 'border-red-400/30',
    pink: 'border-pink-400/30',
    indigo: 'border-indigo-400/30'
  };

  return (
    <motion.div
      initial={getInitial(direction)}
      whileInView={getAnimate}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.15, type: 'spring', bounce: 0.3 }}
      className={`glass rounded-3xl p-6 card-hover text-center border ${borderVariants[event.color]}`}
      data-testid={`card-${event.id}`}
    >
      <img 
        src={event.image} 
        alt={event.title} 
        className="w-full h-48 object-cover rounded-2xl mb-6"
      />
      <h4 className={`font-semibold text-xl mb-4 ${colorVariants[event.color]}`}>
        {event.title}
      </h4>
      <p className="text-gray-300 mb-4">{event.description}</p>
      <div className="mb-4">
        <h5 className="font-medium text-gray-300 mb-2">Rules:</h5>
        <ul className="text-sm text-gray-300 space-y-1 text-left pl-5 list-disc">
          {event.rules.map((rule, idx) => (
            <li key={idx}>{rule}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {event.tags.map((tag, idx) => (
          <span key={idx} className="bg-white/10 px-3 py-1 rounded-full text-sm">
            {tag}
          </span>
        ))}
        <span className="bg-blue-500/20 px-3 py-1 rounded-full text-sm">
          {event.teamSize}
        </span>
      </div>
    </motion.div>
  );
};

const Events: React.FC = () => {
  const technicalEvents: EventItem[] = [
    {
      id: 'paper-presentation',
      title: 'Paper Presentation',
      description: 'Present your research and innovative ideas in AI and Data Science to a panel of expert judges.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      color: 'yellow',
      rules: [
        'Maximum of 4 members per team',
        '5-10 minutes presentation time',
        'Submit abstract in advance',
        'PPT slides required'
      ],
      teamSize: '4 Members',
      tags: ['Research', 'Presentation']
    },
    {
      id: 'project-expo',
      title: 'Project Expo',
      description: 'Showcase your innovative projects and prototypes in AI, ML, and Data Science applications.',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      color: 'purple',
      rules: [
        'Maximum of 3-4 members per team',
        'Working prototype required',
        '10 minutes presentation time',
        'Bring your own devices'
      ],
      teamSize: '3-4 Members',
      tags: ['Project', 'Demo']
    },
    {
      id: 'code-debugging',
      title: 'Code Debugging',
      description: 'Test your coding skills by finding and fixing bugs in the given code snippets against the clock.',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      color: 'blue',
      rules: [
        'Team of 1 member',
        'Multiple debugging rounds',
        '30 minutes time limit',
        'No internet access allowed'
      ],
      teamSize: '1 Member',
      tags: ['Coding', 'Debugging']
    },
    {
      id: 'quiz',
      title: 'Quiz',
      description: 'Challenge your knowledge in AI, Data Science, and emerging technologies through rapid-fire questions.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      color: 'green',
      rules: [
        'Team of 1 member',
        'Multiple rounds of questions',
        '45 minutes total time',
        'No external help allowed'
      ],
      teamSize: '1 Member',
      tags: ['Quiz', 'Knowledge']
    }
  ];

  const nonTechnicalEvents: EventItem[] = [
    {
      id: 'connection',
      title: 'Connection',
      description: 'A fun word association game that tests your ability to link concepts and think creatively.',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      color: 'pink',
      rules: [
        'Team of 2 members',
        'Word association challenges',
        '20 minutes time limit',
        'Most creative connections win'
      ],
      teamSize: '2 Members',
      tags: ['Word Game', 'Creativity']
    },
    {
      id: 'free-fire',
      title: 'Free Fire',
      description: 'Battle royale gaming competition. Show your gaming skills and strategic thinking.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      color: 'red',
      rules: [
        'Team of 4 members (squad)',
        'Battle royale format',
        '1 hour tournament time',
        'Follow game rules strictly'
      ],
      teamSize: '4 Members',
      tags: ['Gaming', 'Strategy']
    },
    {
      id: 'twist-game',
      title: 'Twist Game',
      description: 'A challenging game with unexpected twists and turns that will test your adaptability.',
      image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      color: 'indigo',
      rules: [
        'Team of 3 members',
        'Mystery challenges revealed',
        '30 minutes time limit',
        'Adaptability is key'
      ],
      teamSize: '3 Members',
      tags: ['Mystery', 'Challenge']
    }
  ];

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
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center px-6 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full mb-4">
              <span className="text-yellow-400 font-medium">Technical Events</span>
            </div>
            <h3 className="text-3xl font-bold text-white mt-2">Challenge Your Technical Skills</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technicalEvents.map((event, idx) => (
              <EventCard 
                key={event.id} 
                event={event} 
                direction={directions[idx % directions.length]} 
                index={idx}
              />
            ))}
          </div>
        </div>

        {/* Non-Technical Events */}
        <div>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center px-6 py-2 bg-pink-400/10 border border-pink-400/30 rounded-full mb-4">
              <span className="text-pink-400 font-medium">Non-Technical Events</span>
            </div>
            <h3 className="text-3xl font-bold text-white mt-2">Fun & Creative Challenges</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {nonTechnicalEvents.map((event, idx) => (
              <EventCard 
                key={event.id} 
                event={event} 
                direction={directions[idx % directions.length]} 
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Coordinators Section */}
      <div className="max-w-7xl mx-auto mt-20 relative">
        <div className="text-center mb-16">
          <h2 className="font-elegant text-4xl md:text-6xl font-bold gradient-text mb-6">Event Coordinators</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-purple-500 mx-auto mb-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Student Coordinators */}
          <div className="glass rounded-3xl p-8 text-center">
            <div className="bg-gradient-to-br from-yellow-400 to-purple-500 p-1 rounded-full w-32 h-32 mx-auto mb-6">
              <div className="bg-slate-900 rounded-full w-full h-full flex items-center justify-center">
                <i className="fas fa-user-graduate text-4xl text-yellow-400"></i>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Student Coordinators</h3>
            <div className="space-y-4 mt-6 text-left">
              <div className="bg-slate-800/50 p-4 rounded-xl">
                <p className="text-yellow-400 font-medium">Final Year</p>
                <p className="text-white">Reshan Hameed</p>
                <a href="tel:9789511971" className="text-blue-400 hover:underline flex items-center justify-center mt-1">
                  <i className="fas fa-phone-alt mr-2"></i> 97895 11971
                </a>
              </div>
              
              <div className="bg-slate-800/50 p-4 rounded-xl">
                <p className="text-purple-400 font-medium">Third Year</p>
                <p className="text-white">Karthikeyan</p>
                <a href="tel:7708302242" className="text-blue-400 hover:underline flex items-center justify-center mt-1">
                  <i className="fas fa-phone-alt mr-2"></i> 77083 02242
                </a>
              </div>
              
              <div className="bg-slate-800/50 p-4 rounded-xl">
                <p className="text-blue-400 font-medium">Second Year</p>
                <p className="text-white">Vijay</p>
                <a href="tel:9345457246" className="text-blue-400 hover:underline flex items-center justify-center mt-1">
                  <i className="fas fa-phone-alt mr-2"></i> 93454 57246
                </a>
              </div>
            </div>
          </div>

          {/* Staff Coordinators */}
          <div className="glass rounded-3xl p-8 text-center">
            <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-1 rounded-full w-32 h-32 mx-auto mb-6">
              <div className="bg-slate-900 rounded-full w-full h-full flex items-center justify-center">
                <i className="fas fa-chalkboard-teacher text-4xl text-purple-400"></i>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Staff Coordinators</h3>
            <div className="space-y-4 mt-6 text-left">
              <div className="bg-slate-800/50 p-4 rounded-xl">
                <p className="text-white font-medium">Mrs. K. BAVITHA (AP, AI&DS)</p>
                <a href="tel:9003605629" className="text-blue-400 hover:underline flex items-center justify-center mt-2">
                  <i className="fas fa-phone-alt mr-2"></i> 90036 05629
                </a>
              </div>
              
              <div className="bg-slate-800/50 p-4 rounded-xl">
                <p className="text-white font-medium">Mrs. M. N. NISHANTHI (AP, AI&DS)</p>
                <a href="tel:8428303052" className="text-blue-400 hover:underline flex items-center justify-center mt-2">
                  <i className="fas fa-phone-alt mr-2"></i> 84283 03052
                </a>
              </div>
            </div>
          </div>

          {/* HOD */}
          <div className="glass rounded-3xl p-8 text-center">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-1 rounded-full w-32 h-32 mx-auto mb-6">
              <div className="bg-slate-900 rounded-full w-full h-full flex items-center justify-center">
                <i className="fas fa-user-tie text-4xl text-blue-400"></i>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Head of Department</h3>
            <div className="bg-slate-800/50 p-6 rounded-xl mt-6">
              <p className="text-white font-medium">Mrs. Jenefa</p>
              <a href="tel:7708661151" className="text-blue-400 hover:underline flex items-center justify-center mt-2 text-lg">
                <i className="fas fa-phone-alt mr-2"></i> 77086 61151
              </a>
              <p className="text-yellow-400 mt-4 text-sm">HOD, AI & DS Department</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;