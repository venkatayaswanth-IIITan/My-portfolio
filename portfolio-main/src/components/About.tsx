import React from 'react';
import { Code2, BookOpen, Coffee } from 'lucide-react';
import icon from './icon.jpg';

const About = () => {
  const skills = [
    'JavaScript', 'ReactJs', 'HTML5/CSS', 'Git/GitHub',
    'Python', 'SQL', 'Tailwind CSS', 'Express-Js', 'Node-Js', 'Mongo-DB', 'BootStrap', 'Pandas', 'Numpy', 'matplotlib', 'Power-BI'
  ];

  const interests = [
    { icon: Code2, title: 'Web Development', desc: 'Building modern, responsive web applications' },
    { icon: BookOpen, title: 'Continuous Learning', desc: 'Always exploring new technologies and frameworks' },
    { icon: Coffee, title: 'Problem Solving', desc: 'Tackling complex challenges with creative solutions' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-pink-400 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <div className="w-72 h-72 bg-gray-800 rounded-full flex items-center justify-center relative">
                  <img
                    src={icon}
                    alt="Profile"
                    className="w-64 h-64 rounded-full object-cover"
                  />
                  {/* Removed decorative blue circle overlay inside the image */}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">Hello! I'm Venkata Yaswanth</h3>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                I'm Pursing Computer Science and Engineering at IIIT KOTTAYAM with a passion for creating digital experiences
                that make a difference. My journey into programming started during my first year of college,
                and I've been hooked ever since.
              </p>
              <p>
                During my studies, I've worked on various projects ranging from web applications to
                mobile apps. I'm particularly interested in frontend development and love creating
                interfaces that are both beautiful and functional.
              </p>
              <p>
                When I'm not coding, you can find me reading tech blogs, contributing to open source
                projects, or exploring new hiking trails. I believe in continuous learning and staying
                updated with the latest industry trends.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {interests.map((interest, index) => (
                <div key={index} className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors duration-300">
                  <interest.icon className={`h-8 w-8 mb-2 ${index === 0 ? 'text-blue-400' : index === 1 ? 'text-pink-400' : 'text-purple-400'}`} />
                  <h4 className="font-semibold text-white mb-1">{interest.title}</h4>
                  <p className="text-gray-400 text-sm">{interest.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Technical Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className={`px-4 py-2 bg-gray-800 rounded-full border transition-all duration-300 cursor-default ${index % 3 === 0
                  ? 'text-blue-400 border-blue-400/30 hover:bg-blue-400 hover:text-black'
                  : index % 3 === 1
                    ? 'text-pink-400 border-pink-400/30 hover:bg-pink-400 hover:text-black'
                    : 'text-purple-400 border-purple-400/30 hover:bg-purple-400 hover:text-black'
                  }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;