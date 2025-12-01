import React from 'react';

const About = () => {
  const skills = [
    { name: 'React', icon: '⚛️', level: 90 },
    { name: 'JavaScript', icon: '🟨', level: 95 },
    { name: 'Node.js', icon: '🟢', level: 85 },
    { name: 'CSS/Tailwind', icon: '🎨', level: 90 },
    { name: 'Python', icon: '🐍', level: 80 },
    { name: 'MongoDB', icon: '🍃', level: 75 },
  ];

  return (
    <section id="about" className="section py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          About Me
        </h2>
        <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
          Passionate developer with a love for creating elegant solutions to complex problems
        </p>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a full-stack developer with a passion for building beautiful and functional web applications. 
              With several years of experience in the industry, I've worked on a variety of projects ranging from 
              small business websites to large-scale enterprise applications.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I believe in writing clean, maintainable code and staying up-to-date with the latest technologies 
              and best practices. When I'm not coding, you can find me exploring new technologies, contributing 
              to open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>
          
          {/* Profile Image Placeholder */}
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full bg-gradient-primary flex items-center justify-center text-6xl shadow-lg">
              👨‍💻
            </div>
          </div>
        </div>
        
        {/* Skills Grid */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 text-white">
            Skills & Technologies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="card group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{skill.icon}</span>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white">{skill.name}</h4>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                      <div 
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
