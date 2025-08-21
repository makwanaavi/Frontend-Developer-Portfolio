import React from 'react';
import { Code, Palette, Zap, Heart } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div ref={elementRef} className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              About <span className="text-[#B9FF66]">Me</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              Passionate about creating digital experiences that make a difference
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                With over <span className="text-[#B9FF66] font-semibold">3+ years</span> of experience in frontend development, 
                I specialize in creating responsive, accessible, and performant web applications using modern technologies.
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                My journey started with a curiosity about how websites work, and it has evolved into a passion for 
                crafting exceptional user experiences. I believe in writing clean, maintainable code and staying 
                up-to-date with the latest industry trends and best practices.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { icon: Code, title: 'Clean Code', desc: 'Writing maintainable & scalable code' },
                  { icon: Palette, title: 'UI/UX Design', desc: 'Creating beautiful interfaces' },
                  { icon: Zap, title: 'Performance', desc: 'Optimizing for speed & efficiency' },
                  { icon: Heart, title: 'User Focus', desc: 'Putting users at the center' }
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="text-center p-4 rounded-lg bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <Icon className="w-8 h-8 text-[#B9FF66] mx-auto mb-2" />
                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-[#B9FF66] to-emerald-400 rounded-2xl p-8 text-slate-900">
                <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Experience', value: '3+ Years' },
                    { label: 'Projects Completed', value: '50+' },
                    { label: 'Technologies', value: '15+' },
                    { label: 'Coffee Consumed', value: '∞' }
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center border-b border-slate-700/20 pb-2">
                      <span className="font-medium">{label}</span>
                      <span className="font-bold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;