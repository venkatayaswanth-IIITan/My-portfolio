import React from 'react';
import { Calendar, MapPin, Award, BookOpen } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      type: 'education',
      title: 'B.Tech in Computer Science and Engineering ',
      organization: 'Indian Institute Of Information Technology Kottayam',
      location: 'Kottayam,Kerala',
      period: 'Aug 2024 - July 2028 ',
      description: ' Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems, Software Engineering, DataScience.',
      achievements: ['CGPA: 7.63/10.0']
    },
    {
      type: 'Internship',
      title: 'Summer Research Intern',
      organization: 'National Institute Of Technology Trichy (NIT Trichy)',
      location: 'Onsite, TamilNadu',
      period: 'May 2025 - Jun 2025',
      description: 'Created an AI content detection website using Django and Python libraries to classify text as human- or AI-generated, with statistical analysis features and  As an Android Developer, I created a Task Manager application for NIT faculty members to help manage meetings, classes, schedules, and other academic tasks. I initially designed it as a website and later converted it into a cross-platform mobile application using React Native for both Android and iOS support',
      achievements: ['We improved the some of the parts of Detection and writern the conference paper and As a Summer Research Intern. I studied the fundamentals of Graph Theory and developed a user-friendly website to help future NIT research interns easily learn graph theory basics. The platform is designed with a simple and intuitive interface to support effective learning for the next generation of students..']
    },
    {
      type: 'Internship',
      title: ' Learning AI Tools And Building AI Agents (Young Innovative Challenge Internship)',
      organization: 'Scaler School Of Technology',
      location: 'Remote,Bangalore',
      period: 'Dec 2024 - Jan 2025',
      description: ' Gained hands-on experience with modern AI tools such as ChatGPT, Claude, Midjourney, and Perplexity; built automated workflows using n8n and developed AI-assisted websites using Lindly, Dora, and Firebase',
      achievements: ['4+ completed projects', '5 deployed applications', '10+ GitHub contributions']
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'education':
        return BookOpen;
      case 'internship':
        return Award;
      default:
        return Calendar;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'education':
        return 'bg-blue-500/20 text-blue-300';
      case 'internship':
        return 'bg-green-500/20 text-green-300';
      default:
        return 'bg-pink-500/20 text-pink-300';
    }
  };

  return (
    <section id="experience" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-pink-400 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Building a foundation in software development through education, internships, and personal projects.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400/30 via-purple-400/30 to-pink-400/30"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = getIcon(exp.type);
              const isEven = index % 2 === 0;

              return (
                <div key={index} className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className={`absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 border-black z-10 ${
                    index === 0 ? 'bg-blue-400' : index === 1 ? 'bg-pink-400' : 'bg-purple-400'
                  }`}></div>

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-gray-900 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-800">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${getTypeColor(exp.type)}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(exp.type)} capitalize`}>
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-3 text-gray-400">
                        <span className={`font-medium ${
                          index === 0 ? 'text-blue-400' : index === 1 ? 'text-pink-400' : 'text-purple-400'
                        }`}>{exp.organization}</span>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </span>
                        </div>
                      </div>

                      <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>

                      <div className="space-y-2">
                        <h4 className={`text-sm font-semibold ${
                          index === 0 ? 'text-blue-400' : index === 1 ? 'text-pink-400' : 'text-purple-400'
                        }`}>Key Achievements:</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-gray-400 text-sm flex items-start">
                              <span className={`mr-2 ${
                                index === 0 ? 'text-blue-400' : index === 1 ? 'text-pink-400' : 'text-purple-400'
                              }`}>•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;