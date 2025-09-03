import React, { useEffect, useState } from 'react';
import { TrendingUp, Zap, Brain, Cpu, User } from 'lucide-react';

const HeroSection = () => {
  const [currentTech, setCurrentTech] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const techKeywords = ['GPT-5', 'Quantum AI', 'Video AI', 'Voice Cloning', 'Robotika', 'Computer Vision'];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % techKeywords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-400/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Floating Icons */}
        <div className="absolute top-20 left-20 animate-bounce delay-300">
          <Brain className="h-8 w-8 text-green-400/30" />
        </div>
        <div className="absolute top-40 right-32 animate-bounce delay-700">
          <Cpu className="h-6 w-6 text-green-300/40" />
        </div>
        <div className="absolute bottom-40 left-32 animate-bounce delay-1000">
          <Zap className="h-10 w-10 text-green-500/20" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className={`text-center max-w-4xl mx-auto transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-green-200 to-green-400 bg-clip-text text-transparent">
              AI Indonesia
            </span>
            <br />
            <span className="bg-gradient-to-r from-green-400 via-green-300 to-green-200 bg-clip-text text-transparent">
              Real-Time
            </span>
          </h1>

          {/* Dynamic Subtitle */}
          <div className="h-16 mb-8 flex items-center justify-center">
            <p className="text-xl md:text-2xl text-gray-300">
              Update terbaru tentang{' '}
              <span className="relative inline-block">
                <span className={`absolute inset-0 bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent font-semibold transform transition-all duration-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}>
                  {techKeywords[currentTech]}
                </span>
              </span>
            </p>
          </div>

          {/* Description */}
          <p className={`text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Tetap terdepan dengan update instan tentang terobosan AI, rilis model, research paper, dan perkembangan industri dari perusahaan terkemuka dunia.
          </p>

          {/* Owner Info */}
          <div className={`mb-12 transform transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <a 
              href="https://www.instagram.com/bung_clonee?igsh=NDlyMXpmeXd5cnVt" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-green-500/20 rounded-full px-6 py-3 hover:border-green-400/40 hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <User className="h-4 w-4 text-green-400 group-hover:text-green-300 transition-colors duration-300" />
              <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Dibuat oleh</span>
              <span className="font-semibold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent group-hover:from-green-300 group-hover:to-green-200 transition-all duration-300">
                Kang Clone
              </span>
            </a>
          </div>

          {/* Stats */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="group">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-green-500/20 rounded-2xl p-6 hover:border-green-400/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-400/10">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-green-400/10 p-3 rounded-full group-hover:bg-green-400/20 transition-colors duration-300">
                    <TrendingUp className="h-8 w-8 text-green-400" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">500+</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Update AI Harian</p>
              </div>
            </div>
            
            <div className="group">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-green-500/20 rounded-2xl p-6 hover:border-green-400/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-400/10">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-green-400/10 p-3 rounded-full group-hover:bg-green-400/20 transition-colors duration-300">
                    <Brain className="h-8 w-8 text-green-400" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">100+</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">AI Tools & Model</p>
              </div>
            </div>
            
            <div className="group">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-green-500/20 rounded-2xl p-6 hover:border-green-400/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-400/10">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-green-400/10 p-3 rounded-full group-hover:bg-green-400/20 transition-colors duration-300">
                    <Zap className="h-8 w-8 text-green-400" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Real-Time</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Update Langsung</p>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className={`animate-bounce transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="inline-flex flex-col items-center space-y-2">
              <span className="text-sm text-gray-500 uppercase tracking-wider">Scroll untuk menjelajah</span>
              <div className="w-px h-8 bg-gradient-to-b from-green-400 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;