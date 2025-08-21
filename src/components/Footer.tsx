import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <div className="text-2xl font-bold">
              <span className="text-[#B9FF66]">{'<'}</span>
              Dev
              <span className="text-[#B9FF66]">{'/>'}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-slate-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-[#B9FF66] fill-current" />
            <span>by John Doe</span>
          </div>
          
          <div className="mt-4 md:mt-0">
            <p className="text-slate-400 text-sm">
              © 2024 All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;