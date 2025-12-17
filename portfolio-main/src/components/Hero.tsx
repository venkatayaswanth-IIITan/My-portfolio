import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const roles = ['Full-Stack Web Developer', 'DataScience Enthusiast', 'Problem Solver'];

  useEffect(() => {
    const currentRole = roles[currentIndex];
    const timeout = setTimeout(() => {
      if (displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else {
        setTimeout(() => {
          setDisplayText('');
          setCurrentIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, roles]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-400/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
            Hi, I'm <span className="bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">Venkata Yaswanth</span>
          </h1>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-300 mb-6">
            I'm a <span className="bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent font-medium">{displayText}</span>
            <span className="animate-pulse">|</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Me Venkata Yaswanth passionate about creating beautiful, functional web applications. 
            I love turning ideas into reality through clean code and innovative solutions.
          </p>
        </div>

        <div className="flex justify-center space-x-6 mb-12">
          <a href="https://github.com/venkatayaswanth-IIITan" target="_blank" rel="noopener noreferrer"
             className="p-3 bg-gray-800 rounded-full hover:bg-blue-400 hover:text-black transition-all duration-300 text-gray-300">
            <Github className="h-6 w-6" />
          </a>
          <a href="https://www.linkedin.com/in/venkata-yaswanth-8bab82321" target="_blank" rel="noopener noreferrer"
             className="p-3 bg-gray-800 rounded-full hover:bg-pink-400 hover:text-black transition-all duration-300 text-gray-300">
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="mailto:yaswanthvenkata245@gmail.com"
             className="p-3 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-blue-400 hover:to-pink-400 hover:text-black transition-all duration-300 text-gray-300">
            <Mail className="h-6 w-6" />
          </a>
        </div>

        <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <button
            onClick={() => scrollToAbout()}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-400 to-pink-400 text-black font-semibold rounded-lg hover:from-blue-500 hover:to-pink-500 transition-all duration-300 hover:scale-105"
          >
            Explore My Work
          </button>
          <a
            href="/resume.pdf"
            download="Venkata_Yaswanth_Resume.pdf"
            className="w-full sm:w-auto inline-block px-8 py-3 border-2 border-blue-400 text-blue-400 font-semibold rounded-lg hover:bg-blue-400 hover:text-black transition-all duration-300"
          >
            Download Resume
          </a>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-blue-400 animate-bounce"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
};

export default Hero;