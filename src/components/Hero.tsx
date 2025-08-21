import React from 'react';
import { ChevronDown, Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#B9FF66] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#B9FF66] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-[#B9FF66] rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fadeInUp">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-[#99ff1d] to-[#99ff1d] p-1 animate-pulse-slow">
              <div className="w-full h-full rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <span className="text-4xl font-bold text-slate-800 dark:text-white">AD</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6">
            Hi, I'm
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#99ff1d] to-[#99ff1d]">
            Avi Makwana
            </span>
          </h1>
          
          <div className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 h-16">
            <div className="typewriter">
              <span className="text-[#99ff1d]">Frontend Developer</span> • 
              <span className="text-[#99ff1d]"> React Specialist</span> • 
              <span className="text-[#99ff1d]"> UI/UX Enthusiast</span>
            </div>
          </div>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Crafting exceptional digital experiences with modern web technologies. 
            Passionate about clean code, intuitive design, and performance optimization.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <button
              onClick={() => scrollToSection('projects')}
              className="bg-[#B9FF66] text-slate-900 px-8 py-3 rounded-full font-semibold hover:bg-emerald-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View My Work
            </button>
            <button className="flex items-center space-x-2 bg-transparent border-2 border-[#B9FF66] text-[#B9FF66] px-8 py-3 rounded-full font-semibold hover:bg-[#B9FF66] hover:text-slate-900 transition-all duration-300 transform hover:scale-105">
              <Download size={18} />
              <span>Download CV</span>
            </button>
          </div>
          
          <div className="flex justify-center space-x-6">
            {[
              { icon: Github, href: '#', label: 'GitHub' },
              { icon: Linkedin, href: '#', label: 'LinkedIn' },
              { icon: Mail, href: '#', label: 'Email' }
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-[#B9FF66] hover:text-slate-900 transition-all duration-300 transform hover:scale-110"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-400 hover:text-[#B9FF66] transition-colors duration-300"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;