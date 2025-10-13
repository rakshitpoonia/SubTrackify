import React from 'react';
import { Github, Linkedin, Globe } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/yourusername',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/yourusername',
      icon: Linkedin,
    },
    {
      name: 'Portfolio',
      href: 'https://yourportfolio.com',
      icon: Globe,
    },
  ];

  return (
    <footer className="bg-gray-900 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center space-y-6 rounded-2xl border-2 border-white/20 bg-gray-900 px-6 py-8 sm:px-8 sm:py-10">
          {/* Connect With Me Section */}
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Connect With Me!
            </h2>
            
            {/* Social Icons */}
            <div className="flex items-center space-x-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/20 text-white transition-all hover:border-indigo-400 hover:bg-white/5 hover:text-indigo-400 sm:h-12 sm:w-12"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5 sm:h-5 sm:w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Developer Credit */}
          <div className="text-center">
            <p className="text-lg font-medium text-gray-300 sm:text-xl">
              Developed by Rakshit Poonia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;